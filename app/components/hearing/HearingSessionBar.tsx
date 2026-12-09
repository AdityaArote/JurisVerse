"use client";

import { useHearingStore } from "@/app/store/useHearingStore";
import { SHOT_LIBRARY } from "@/data/courtroom/shots";
import { UI_COPY } from "@/app/lib/i18n";
import type { ProceedingSectionId } from "@/data/courtroom/proceedingTemplates";
import type { JudgeMood, SupportedLanguage } from "@/app/types/case";
import { ClerkCoachOverlay } from "./ClerkCoachOverlay";
import {
  AlertTriangle,
  Clock,
  Gavel,
  Hand,
  Keyboard,
  RotateCcw,
  Scale,
  Volume2,
} from "lucide-react";

function formatClock(sec: number | null): string {
  if (sec === null) return "--:--";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

const MOOD_BADGE: Record<JudgeMood, { label: string; cls: string }> = {
  persuaded: {
    label: "Bench Reaction: Leaning In",
    cls: "border-[#5f8d6b]/60 bg-[#152019] text-[#cfe3d3]",
  },
  inclined: {
    label: "Bench Reaction: Leaning In",
    cls: "border-[#C2A26D]/60 bg-[#12100E] text-[#C2A26D]",
  },
  attentive: {
    label: "Bench Reaction: Attentive",
    cls: "border-[rgba(239,234,224,0.2)] bg-[#12100E] text-[#EFEAE0]",
  },
  probing: {
    label: "Bench Reaction: Probing",
    cls: "border-[#C2A26D]/50 bg-[#221a12] text-[#e8cf9b]",
  },
  sceptical: {
    label: "Bench Reaction: Sceptical",
    cls: "border-[#b55a4a]/60 bg-[#221513] text-[#e6b8af]",
  },
};

const SECTION_SHORT: { id: ProceedingSectionId; label: string }[] = [
  { id: "A", label: "A. Pre-Hearing" },
  { id: "B", label: "B. Filings" },
  { id: "C", label: "C. Assembles" },
  { id: "D", label: "D. Oral Hearing" },
  { id: "E", label: "E. Reserved" },
  { id: "F", label: "F. Pronounced" },
  { id: "G", label: "G. Post-Judgment" },
];

interface HearingSessionBarProps {
  language?: SupportedLanguage;
  hasEarnedSeal: boolean;
  clerkCoachOpen: boolean;
  onToggleClerkCoach: () => void;
  onInterruptionDecision?: (yielded: boolean) => void;
  onResetProceeding?: () => void;
}

export function HearingSessionBar({
  language = "en",
  hasEarnedSeal,
  clerkCoachOpen,
  onToggleClerkCoach,
  onInterruptionDecision,
  onResetProceeding,
}: HearingSessionBarProps) {
  const uiCopy = UI_COPY[language];
  const proceedingPhases = useHearingStore((s) => s.proceedingPhases);
  const currentPhaseId = useHearingStore((s) => s.currentPhaseId);
  const activeRole = useHearingStore((s) => s.activeRole);
  const activeSpeaker = useHearingStore((s) => s.activeSpeaker);
  const speakerLabel = useHearingStore((s) => s.speakerLabel);
  const subtitleText = useHearingStore((s) => s.subtitleText);
  const lastSfxCue = useHearingStore((s) => s.lastSfxCue);
  const petitionerClockSec = useHearingStore((s) => s.petitionerClockSec);
  const respondentClockSec = useHearingStore((s) => s.respondentClockSec);
  const timerActive = useHearingStore((s) => s.timerActive);
  const interruptionActive = useHearingStore((s) => s.interruptionActive);
  const interruptionPausedNotice = useHearingStore(
    (s) => s.interruptionPausedNotice
  );
  const activeShotId = useHearingStore((s) => s.activeShotId);
  const autoMode = useHearingStore((s) => s.autoMode);
  const reducedMotion = useHearingStore((s) => s.reducedMotion);
  const judgeMood = useHearingStore((s) => s.judgeMood);
  const learningMode = useHearingStore((s) => s.learningMode);

  const setReducedMotion = useHearingStore((s) => s.setReducedMotion);
  const resetProceeding = useHearingStore((s) => s.resetProceeding);
  const yieldToBenchInterruption = useHearingStore(
    (s) => s.yieldToBenchInterruption
  );
  const pushPastBenchInterruption = useHearingStore(
    (s) => s.pushPastBenchInterruption
  );

  const phaseIdx = proceedingPhases.findIndex((p) => p.id === currentPhaseId);
  const currentPhase = proceedingPhases[phaseIdx >= 0 ? phaseIdx : 0];
  const shotMeta = SHOT_LIBRARY[activeShotId];
  const moodMeta = MOOD_BADGE[judgeMood];

  if (!currentPhase) return null;

  const sectionOrder: ProceedingSectionId[] = ["A", "B", "C", "D", "E", "F", "G"];
  const activeSectionIdx = sectionOrder.indexOf(currentPhase.section);

  const handleYield = () => {
    yieldToBenchInterruption();
    onInterruptionDecision?.(true);
  };

  const handlePushPast = () => {
    pushPastBenchInterruption();
    onInterruptionDecision?.(false);
  };

  return (
    <section
      aria-label="Supreme Court Proceeding Director"
      className="space-y-3 rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4 text-[#EFEAE0] sm:p-5"
    >
      {/* Top Meta Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(239,234,224,0.12)] pb-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono-citation text-[#C2A26D]">
            <Gavel className="h-3.5 w-3.5" />
            Phase {String(phaseIdx + 1).padStart(2, "0")}/
            {proceedingPhases.length} · {currentPhase.title}
          </span>
          <span className="text-[#9A9286]/40" aria-hidden="true">
            |
          </span>
          <span className="font-mono-citation text-[10px] text-[#9A9286]">
            Role: {activeRole.toUpperCase()}
          </span>
          <span className="text-[#9A9286]/40" aria-hidden="true">
            |
          </span>
          <span className="font-mono-citation text-[10px] text-[#9A9286]">
            Shot: {shotMeta?.shortLabel || activeShotId}{" "}
            {autoMode ? "(Director)" : "(Manual)"}
          </span>
          <span
            className={`rounded-[2px] border px-2 py-0.5 font-mono-citation text-[9px] ${moodMeta.cls}`}
          >
            {moodMeta.label}
          </span>
          <span
            title="Audio cue"
            className="hidden items-center gap-1 rounded-[2px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] px-2 py-0.5 font-mono-citation text-[9px] text-[#9A9286] xl:inline-flex"
          >
            <Volume2 className="h-2.5 w-2.5 text-[#C2A26D]" />
            {lastSfxCue}
          </span>
        </div>

        {/* Side Clocks & Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`inline-flex items-center gap-2 rounded-[3px] border bg-[#12100E] px-2.5 py-1 font-mono-citation text-[10px] ${
              timerActive && petitionerClockSec <= 20
                ? "border-[#b55a4a]/70 text-[#e6b8af]"
                : "border-[rgba(239,234,224,0.16)] text-[#EFEAE0]"
            }`}
            title="Compressed Petitioner side oral clock"
          >
            <Clock className="h-3 w-3 text-[#C2A26D]" />
            <span>Pet: {formatClock(petitionerClockSec)}</span>
            <span className="text-[#9A9286]/40">|</span>
            <span>Resp: {formatClock(respondentClockSec)}</span>
          </div>

          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            aria-pressed={reducedMotion}
            className={`rounded-[3px] border px-2.5 py-1 font-mono-citation text-[10px] transition ${
              reducedMotion
                ? "border-[#C2A26D] bg-[#12100E] text-[#C2A26D]"
                : "border-[rgba(239,234,224,0.14)] text-[#9A9286] hover:text-[#EFEAE0]"
            }`}
          >
            {reducedMotion ? "Reduced Motion" : "Motion: Full"}
          </button>

          <button
            type="button"
            onClick={() => {
              resetProceeding();
              onResetProceeding?.();
            }}
            className="inline-flex items-center gap-1 rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-2.5 py-1 font-mono-citation text-[10px] text-[#9A9286] transition hover:text-[#EFEAE0]"
          >
            <RotateCcw className="h-2.5 w-2.5" /> {uiCopy.resetProceedingBtn}
          </button>
        </div>
      </div>

      {/* Section A -> G Strip + Compressed Timer Note */}
      <div className="space-y-1.5">
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-7 sm:gap-1 sm:overflow-visible sm:pb-0">
          {SECTION_SHORT.map((sec, idx) => {
            const active = sec.id === currentPhase.section;
            const passed = idx < activeSectionIdx;
            return (
              <div key={sec.id} className="min-w-[88px] shrink-0 space-y-1 sm:min-w-0">
                <div
                  className={`h-1.5 rounded-[1px] transition-colors ${
                    active
                      ? "bg-[#EFEAE0]"
                      : passed
                      ? "bg-[#C2A26D]"
                      : "bg-[rgba(239,234,224,0.12)]"
                  }`}
                />
                <div
                  className={`truncate font-mono-citation text-[8.5px] ${
                    active
                      ? "text-[#EFEAE0]"
                      : passed
                      ? "text-[#C2A26D]"
                      : "text-[#9A9286]/70"
                  }`}
                >
                  {uiCopy.sectionShortLabels[sec.id]}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#9A9286]">
          <span>
            {uiCopy.modePrefix} <strong className="text-[#EFEAE0]">{learningMode === "moot" ? "MOOT" : "LEARN"}</strong> · {uiCopy.compressedClocksNote}
          </span>
          <span className="font-mono-citation text-[9px] text-[#C2A26D]">
            {uiCopy.fullSequenceLabel} ({phaseIdx + 1}/{proceedingPhases.length})
          </span>
        </div>
      </div>

      {/* Clerk Coach Overlay (fades after first Seal, toggleable anytime) */}
      <ClerkCoachOverlay
        phase={currentPhase}
        language={language}
        hasEarnedSeal={hasEarnedSeal}
        coachOpen={clerkCoachOpen}
        onToggleCoach={onToggleClerkCoach}
      />

      {/* Cinematic Lower-Third Captions & Speaker Identity */}
      <div
        role="status"
        aria-live="polite"
        className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-citation text-[10px] text-[#C2A26D]">
            {speakerLabel} · {activeSpeaker.replaceAll("_", " ")}
          </span>
          <span className="font-mono-citation text-[9px] text-[#9A9286]">
            {uiCopy.sectionShortLabels[currentPhase.section]}
          </span>
        </div>
        <p className="font-serif-display mt-1 text-lg font-normal leading-snug text-[#EFEAE0] sm:text-xl">
          {subtitleText}
        </p>
      </div>

      {/* Mid-Argument Bench Interruption Gate (Counsel must yield instead of talking over Bench) */}
      {interruptionActive && activeRole !== "judge" && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[3px] border border-[#C2A26D]/65 bg-[#12100E] p-3.5 text-xs">
          <div className="flex items-start gap-2">
            <Hand className="mt-0.5 h-4 w-4 shrink-0 text-[#C2A26D]" />
            <div>
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                {uiCopy.interruptionTitle}
              </div>
              <p className="mt-0.5 text-[#EFEAE0]/90">
                {uiCopy.interruptionBody}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleYield}
              className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#EFEAE0] px-3 py-1.5 font-medium text-[#12100E] transition hover:bg-[#C2A26D]"
            >
              <Scale className="h-3.5 w-3.5" /> {uiCopy.yieldBenchBtn}
            </button>
            <button
              type="button"
              onClick={handlePushPast}
              className="rounded-[3px] border border-[#b55a4a]/50 bg-[#221513] px-3 py-1.5 text-[11px] text-[#e6b8af] transition hover:border-[#b55a4a]"
            >
              {uiCopy.pressAheadBtn}
            </button>
          </div>
        </div>
      )}

      {interruptionPausedNotice && (
        <div className="flex items-center gap-2 rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] px-3 py-2 text-[11px] text-[#C2A26D]">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>{interruptionPausedNotice}</span>
        </div>
      )}

      <div className="flex items-center gap-1.5 font-mono-citation text-[9.5px] text-[#9A9286]">
        <Keyboard className="h-3 w-3 text-[#C2A26D]" />
        Shots menu overrides Auto Director for 8s · Esc resets Free Look
      </div>
    </section>
  );
}
