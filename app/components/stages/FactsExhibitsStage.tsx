"use client";

import { useState } from "react";
import type { LandmarkCase } from "@/app/types/case";
import { BookmarkCheck, BookmarkPlus, ExternalLink, FileText, SearchCheck } from "lucide-react";

interface FactsExhibitsStageProps {
  caseItem: LandmarkCase;
  discoveredFacts: number[];
  collectedExhibits: string[];
  onDiscoverFact: (index: number) => void;
  onToggleExhibit: (id: string) => void;
  onContinue: () => void;
}

export function FactsExhibitsStage({
  caseItem,
  discoveredFacts,
  collectedExhibits,
  onDiscoverFact,
  onToggleExhibit,
  onContinue,
}: FactsExhibitsStageProps) {
  const [selectedExhibitId, setSelectedExhibitId] = useState(
    caseItem.exhibits[0]?.id || ""
  );

  const selectedExhibit =
    caseItem.exhibits.find((e) => e.id === selectedExhibitId) || caseItem.exhibits[0];
  const allFactsUnlocked = discoveredFacts.length >= caseItem.facts.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dcd2be] pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#a32822]">
            Stage 1 • Facts & Primary Legal Record
          </span>
          <h2 className="font-serif-display mt-0.5 text-2xl font-bold text-[#0e2444]">
            Explore Case Facts & Primary Sources
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="rounded-full border border-[#c99d48]/60 bg-[#f8eed2] px-3 py-1 text-[#0e2444]">
            Facts: {discoveredFacts.length}/{caseItem.facts.length}
          </span>
          <span className="rounded-full border border-[#dcd2be] bg-white px-3 py-1 text-[#0e2444]">
            Exhibits: {collectedExhibits.length}/{caseItem.exhibits.length}
          </span>
        </div>
      </div>

      {/* Constitutional Background */}
      <div className="parchment-card rounded-xl p-4">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#785721]">
          Constitutional Context
        </div>
        <p className="mt-1 text-sm leading-relaxed text-[#221a11]">
          {caseItem.constitutionalBackground}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Tap-to-Reveal Case Facts (+10 XP) */}
        <div className="space-y-2.5 lg:col-span-5">
          <h3 className="text-sm font-bold text-[#0e2444]">
            1. Tap Each Fact Card (+10 XP each)
          </h3>
          {caseItem.facts.map((fact, idx) => {
            const unlocked = discoveredFacts.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onDiscoverFact(idx)}
                className={`w-full rounded-xl border-2 p-3.5 text-left text-sm transition ${
                  unlocked
                    ? "border-[#177f7f] bg-[#edf8f8] text-[#172030]"
                    : "border-[#dcd2be] bg-white text-[#5a6578] hover:border-[#c99d48]"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 shrink-0">
                    {unlocked ? (
                      <SearchCheck className="h-4 w-4 text-[#177f7f]" />
                    ) : (
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0e2444] text-[10px] font-bold text-white">
                        {idx + 1}
                      </span>
                    )}
                  </span>
                  <span className={unlocked ? "font-medium leading-relaxed" : "font-semibold"}>
                    {unlocked ? fact : `Tap to inspect Case Fact #${idx + 1}`}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Primary Source Exhibit Browser */}
        <div className="rounded-2xl border border-[#dcd2be] bg-white p-4 shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eee7d8] pb-3">
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#0e2444]">
              <FileText className="h-4 w-4 text-[#c99d48]" />
              2. Primary Legal Exhibits
            </h3>
            <span className="text-[11px] text-[#5a6578]">
              Citations from official Constitution & Supreme Court Reports
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {caseItem.exhibits.map((exhibit) => {
              const selected = selectedExhibit?.id === exhibit.id;
              const collected = collectedExhibits.includes(exhibit.id);
              return (
                <button
                  key={exhibit.id}
                  type="button"
                  onClick={() => setSelectedExhibitId(exhibit.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? "border-[#0e2444] bg-[#0e2444] text-white"
                      : "border-[#dcd2be] bg-[#faf7f0] text-[#172030] hover:bg-[#f0e9d9]"
                  }`}
                >
                  {collected ? "✓ " : ""}
                  {exhibit.title}
                </button>
              );
            })}
          </div>

          {selectedExhibit && (
            <div className="mt-4 space-y-3 rounded-xl border border-[#e7decb] bg-[#fcfaf4] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                    selectedExhibit.classification === "Historical fact"
                      ? "bg-[#f4e7ca] text-[#73551f]"
                      : "bg-[#e3edf7] text-[#1d4570]"
                  }`}
                >
                  {selectedExhibit.classification}
                </span>
                <a
                  href={selectedExhibit.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#a32822] hover:underline"
                >
                  Open Primary Source <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <h4 className="font-serif-display text-lg font-bold text-[#0e2444]">
                {selectedExhibit.title}
              </h4>
              <p className="text-xs leading-relaxed text-[#5a6578]">
                {selectedExhibit.summary}
              </p>

              <blockquote className="border-l-4 border-[#c99d48] bg-white px-3.5 py-2.5 font-serif-display text-sm italic leading-relaxed text-[#172030]">
                {selectedExhibit.extract}
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[11px] text-[#5a6578]">
                  <strong>Source:</strong> {selectedExhibit.sourceLabel} • {selectedExhibit.sourceLocator}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleExhibit(selectedExhibit.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                    collectedExhibits.includes(selectedExhibit.id)
                      ? "border-[#1c6f46] bg-[#e7f4ec] text-[#1c6f46]"
                      : "border-[#0e2444] bg-white text-[#0e2444] hover:bg-[#0e2444] hover:text-white"
                  }`}
                >
                  {collectedExhibits.includes(selectedExhibit.id) ? (
                    <>
                      <BookmarkCheck className="h-3.5 w-3.5" /> In Case File
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-3.5 w-3.5" /> Add to Case File
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          disabled={!allFactsUnlocked}
          onClick={onContinue}
          className="rounded-xl bg-[#177f7f] px-5 py-2.5 text-sm font-bold text-white shadow transition hover:bg-[#126868] disabled:cursor-not-allowed disabled:opacity-45"
        >
          {allFactsUnlocked
            ? "Continue to Storyboard Mode →"
            : `Reveal all ${caseItem.facts.length} facts to continue (${discoveredFacts.length}/${caseItem.facts.length})`}
        </button>
      </div>
    </div>
  );
}

