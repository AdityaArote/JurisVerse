"use client";

import { useState } from "react";
import type { LandmarkCase, LearningMode } from "@/app/types/case";
import { SourceStatusBadge, UnverifiedBadge } from "@/app/components/ui/UnverifiedBadge";
import {
  AlertTriangle,
  BookOpen,
  BookmarkCheck,
  BookmarkPlus,
  ClipboardCheck,
  ExternalLink,
  FileText,
  Info,
  Lock,
  SearchCheck,
} from "lucide-react";

interface FactsExhibitsStageProps {
  caseItem: LandmarkCase;
  mode: LearningMode;
  plainEnglish: boolean;
  judgmentRevealed: boolean;
  onTogglePlainEnglish: () => void;
  onOpenGlossary: () => void;
  preTestCompleted: boolean;
  onOpenPreTest: () => void;
  discoveredFacts: number[];
  collectedExhibits: string[];
  onDiscoverFact: (index: number) => void;
  onToggleExhibit: (id: string) => void;
  onContinue: () => void;
}

export function FactsExhibitsStage({
  caseItem,
  mode,
  plainEnglish,
  judgmentRevealed,
  onTogglePlainEnglish,
  onOpenGlossary,
  preTestCompleted,
  onOpenPreTest,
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
  const showPlain = mode === "learn" && plainEnglish;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-5">
        <div>
          <span className="font-mono-citation text-[#C2A26D]">
            Stage 01 · Facts &amp; Primary Legal Record
          </span>
          <h2 className="font-serif-display mt-1 text-2xl font-normal tracking-[-0.02em] text-[#EFEAE0] sm:text-3xl">
            Explore Case Facts &amp; Primary Sources
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono-citation text-[11px]">
          {mode === "learn" && (
            <>
              <button
                type="button"
                onClick={onTogglePlainEnglish}
                aria-pressed={plainEnglish}
                className={`rounded-[3px] border px-3 py-1.5 transition ${
                  plainEnglish
                    ? "border-[#C2A26D] bg-[#C2A26D]/15 text-[#C2A26D]"
                    : "border-[rgba(239,234,224,0.16)] bg-[#12100E] text-[#9A9286] hover:text-[#EFEAE0]"
                }`}
              >
                {plainEnglish ? "Plain English: On" : "Plain English: Off"}
              </button>
              <button
                type="button"
                onClick={onOpenGlossary}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-1.5 text-[#EFEAE0] transition hover:border-[#C2A26D] hover:text-[#C2A26D]"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#C2A26D]" />
                Glossary
              </button>
            </>
          )}
          <span className="rounded-[3px] border border-[rgba(194,162,109,0.45)] bg-[#12100E] px-3 py-1.5 text-[#C2A26D]">
            Facts: {discoveredFacts.length}/{caseItem.facts.length}
          </span>
          <span className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] px-3 py-1.5 text-[#9A9286]">
            Exhibits: {collectedExhibits.length}/{caseItem.exhibits.length}
          </span>
        </div>
      </div>

      {/* Optional Baseline Pre-Test Prompt */}
      {!preTestCompleted && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[3px] border border-[rgba(194,162,109,0.45)] bg-[#12100E] p-4">
          <div className="flex items-start gap-2.5">
            <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C2A26D]" />
            <div>
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                Optional Diagnostic Pre-Test
              </div>
              <p className="mt-0.5 text-xs text-[#9A9286]">
                Take a 6-question baseline before studying to measure your constitutional learning gain afterward (+15 XP).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenPreTest}
            className="rounded-[3px] border border-[#C2A26D] bg-[#1B1815] px-3.5 py-1.5 text-xs font-medium text-[#C2A26D] transition hover:bg-[#C2A26D] hover:text-[#12100E]"
          >
            Start Pre-Test
          </button>
        </div>
      )}

      {/* Updated Law Note (e.g. Ratlam CrPC s.133 -> BNSS s.152) */}
      {caseItem.updatedLawNote && (
        <div className="rounded-[3px] border border-[#C2A26D]/55 bg-[#12100E] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono-citation text-[10px] text-[#C2A26D]">
              <Info className="h-3.5 w-3.5" />
              {caseItem.updatedLawNote.title} · Effective {caseItem.updatedLawNote.effectiveDate}
            </div>
            {caseItem.updatedLawNote.todoVerify && (
              <UnverifiedBadge
                label="Unverified Text Parity"
                title={caseItem.updatedLawNote.todoVerify}
              />
            )}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#EFEAE0]/90">
            <strong className="font-medium text-[#EFEAE0]">
              {caseItem.updatedLawNote.oldProvision} → {caseItem.updatedLawNote.newProvision}:
            </strong>{" "}
            {caseItem.updatedLawNote.summary}
          </p>
        </div>
      )}

      {/* Constitutional Background */}
      <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-4 sm:p-5">
        <div className="font-mono-citation text-[#C2A26D]">
          {showPlain ? "Plain-English Context" : "Constitutional Context"}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[#EFEAE0]/90">
          {showPlain ? caseItem.plainEnglishBackground : caseItem.constitutionalBackground}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Tap-to-Inspect Case Facts (No passive XP farming) */}
        <div className="space-y-2.5 lg:col-span-5">
          <h3 className="font-mono-citation text-[#9A9286]">
            1. Inspect Case Facts ({discoveredFacts.length}/{caseItem.facts.length})
          </h3>
          {caseItem.facts.map((fact, idx) => {
            const unlocked = discoveredFacts.includes(idx);
            const num = String(idx + 1).padStart(2, "0");
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onDiscoverFact(idx)}
                className={`w-full rounded-[3px] border p-3.5 text-left text-sm transition ${
                  unlocked
                    ? "border-[rgba(194,162,109,0.55)] bg-[#12100E] text-[#EFEAE0]"
                    : "border-[rgba(239,234,224,0.14)] bg-[#12100E]/65 text-[#9A9286] hover:border-[rgba(194,162,109,0.4)] hover:text-[#EFEAE0]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0">
                    {unlocked ? (
                      <SearchCheck className="h-4 w-4 text-[#C2A26D]" />
                    ) : (
                      <span className="font-mono-citation text-[#C2A26D]">{num}</span>
                    )}
                  </span>
                  <span className={unlocked ? "font-normal leading-relaxed" : "font-medium"}>
                    {unlocked ? fact : `Inspect Case Fact #${idx + 1}`}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Primary Source Exhibit Browser */}
        <div className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(239,234,224,0.14)] pb-3">
            <h3 className="flex items-center gap-2 font-mono-citation text-[#EFEAE0]">
              <FileText className="h-3.5 w-3.5 text-[#C2A26D]" />
              2. Primary Legal Exhibits ({caseItem.exhibits.length})
            </h3>
            <span className="text-[11px] text-[#9A9286]">
              Constitution, Statutes &amp; Supreme Court Record
            </span>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {caseItem.exhibits.map((exhibit) => {
              const selected = selectedExhibit?.id === exhibit.id;
              const collected = collectedExhibits.includes(exhibit.id);
              const isSealedPost = Boolean(exhibit.postPronouncementOnly && !judgmentRevealed);
              return (
                <button
                  key={exhibit.id}
                  type="button"
                  onClick={() => setSelectedExhibitId(exhibit.id)}
                  className={`inline-flex items-center gap-1 rounded-[3px] border px-2.5 py-1.5 text-xs font-normal transition ${
                    selected
                      ? "border-[#EFEAE0] bg-[#EFEAE0] text-[#12100E]"
                      : "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#9A9286] hover:border-[rgba(194,162,109,0.45)] hover:text-[#EFEAE0]"
                  }`}
                >
                  {isSealedPost && <Lock className="h-3 w-3 opacity-70" />}
                  {collected ? "✓ " : ""}
                  {exhibit.title}
                </button>
              );
            })}
          </div>

          {selectedExhibit && (
            selectedExhibit.postPronouncementOnly && !judgmentRevealed ? (
              <div className="mt-4 rounded-[3px] border border-[rgba(194,162,109,0.35)] bg-[#1B1815] p-5 text-center">
                <Lock className="mx-auto h-5 w-5 text-[#C2A26D]" />
                <div className="mt-2 font-mono-citation text-[10px] text-[#C2A26D]">
                  Post-Pronouncement Authority · Sealed Before Phase F
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9A9286]">
                  &ldquo;{selectedExhibit.title}&rdquo; summarizes post-judgment directions and developments, so it unlocks automatically after Open-Court Pronouncement (Phase F) to protect your unassisted prediction.
                </p>
              </div>
            ) : (
            <div className="mt-4 space-y-3.5 rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#1B1815] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-[2px] border px-2 py-0.5 font-mono-citation text-[10px] ${
                      selectedExhibit.classification === "Historical fact"
                        ? "border-[rgba(194,162,109,0.4)] bg-[#12100E] text-[#C2A26D]"
                        : "border-[rgba(239,234,224,0.2)] bg-[#12100E] text-[#EFEAE0]"
                    }`}
                  >
                    {selectedExhibit.classification}
                  </span>
                  <SourceStatusBadge
                    status={
                      selectedExhibit.sourceStatus ||
                      (selectedExhibit.sourceUrl.endsWith("main.sci.gov.in/")
                        ? "widely-reported-citation-pending"
                        : "verified-primary")
                    }
                    title={`${selectedExhibit.sourceLabel} · ${selectedExhibit.sourceLocator}`}
                  />
                </div>
                <a
                  href={selectedExhibit.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C2A26D] underline-offset-4 transition hover:text-[#EFEAE0] hover:underline"
                >
                  Open Primary Source <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <h4 className="font-serif-display text-xl font-normal text-[#EFEAE0]">
                {selectedExhibit.title}
              </h4>
              <p className="text-xs leading-relaxed text-[#9A9286]">
                {showPlain ? selectedExhibit.plainEnglish : selectedExhibit.summary}
              </p>

              <blockquote className="border-l-2 border-[#C2A26D] bg-[#12100E] px-4 py-3 font-serif-display text-base italic leading-relaxed text-[#EFEAE0]">
                {selectedExhibit.extract}
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[11px] text-[#9A9286]">
                  <strong className="font-medium text-[#EFEAE0]">Source:</strong>{" "}
                  {selectedExhibit.sourceLabel} · {selectedExhibit.sourceLocator}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleExhibit(selectedExhibit.id)}
                  className={`inline-flex items-center gap-1.5 rounded-[3px] border px-3 py-1.5 text-xs font-medium transition ${
                    collectedExhibits.includes(selectedExhibit.id)
                      ? "border-[#C2A26D] bg-[#C2A26D]/15 text-[#C2A26D]"
                      : "border-[rgba(239,234,224,0.22)] bg-[#12100E] text-[#EFEAE0] hover:border-[#C2A26D]"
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
            )
          )}
        </div>
      </div>

      {/* Common Misconceptions Watchlist */}
      <div className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-4 sm:p-5">
        <div className="flex items-center gap-2 font-mono-citation text-[#C2A26D]">
          <AlertTriangle className="h-3.5 w-3.5" />
          Common Misconceptions to Watch For
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          {caseItem.commonMisconceptions.map((item) => (
            <div
              key={item.id}
              className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#1B1815] p-3.5"
            >
              <div className="font-mono-citation text-[9px] text-[#e6b8af]">
                Myth
              </div>
              <p className="mt-1 text-xs font-medium leading-snug text-[#EFEAE0]">
                {item.myth}
              </p>
              <div className="mt-2.5 flex items-center gap-1.5 font-mono-citation text-[9px] text-[#84b891]">
                {!judgmentRevealed && <Lock className="h-3 w-3 text-[#C2A26D]" />}
                <span>
                  {judgmentRevealed
                    ? "Constitutional Reality"
                    : "Answer Unlocks at Pronouncement (Phase F)"}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#9A9286]">
                {judgmentRevealed
                  ? item.reality
                  : "Form your own view before seeing the Court's resolution in Stage 4 / Phase F."}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end border-t border-[rgba(239,234,224,0.1)] pt-4">
        <button
          type="button"
          disabled={!allFactsUnlocked}
          onClick={onContinue}
          className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {allFactsUnlocked
            ? "Continue to Storyboard →"
            : `Reveal all ${caseItem.facts.length} facts to continue (${discoveredFacts.length}/${caseItem.facts.length})`}
        </button>
      </div>
    </div>
  );
}
