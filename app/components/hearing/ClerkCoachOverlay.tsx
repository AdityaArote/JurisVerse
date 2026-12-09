"use client";

import type { ProceedingPhaseSpec } from "@/data/courtroom/proceedingTemplates";
import { SourceStatusBadge } from "@/app/components/ui/UnverifiedBadge";
import { Eye, EyeOff, HelpCircle, Scale } from "lucide-react";

interface ClerkCoachOverlayProps {
  phase: ProceedingPhaseSpec;
  hasEarnedSeal: boolean;
  coachOpen: boolean;
  onToggleCoach: () => void;
}

export function ClerkCoachOverlay({
  phase,
  hasEarnedSeal,
  coachOpen,
  onToggleCoach,
}: ClerkCoachOverlayProps) {
  const ruleNeedsVerify = phase.ruleReference.includes("TODO-verify");

  if (!coachOpen) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] px-3.5 py-2">
        <div className="flex items-center gap-2 text-[11px] text-[#9A9286]">
          <HelpCircle className="h-3.5 w-3.5 text-[#C2A26D]" />
          <span>
            {hasEarnedSeal
              ? "Clerk Coach auto-minimized (1+ Seal earned · toggle anytime)"
              : "Clerk Coach hidden · toggle for procedural guidance"}
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleCoach}
          className="inline-flex items-center gap-1 rounded-[2px] border border-[rgba(194,162,109,0.4)] bg-[#1B1815] px-2.5 py-1 font-mono-citation text-[9px] text-[#C2A26D] transition hover:bg-[#C2A26D] hover:text-[#12100E]"
        >
          <Eye className="h-3 w-3" /> Show Clerk Guide
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Courtroom Clerk Coach Overlay"
      className="rounded-[3px] border border-[rgba(194,162,109,0.4)] bg-[#12100E]/95 p-3.5 text-xs"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono-citation text-[10px] text-[#C2A26D]">
            <Scale className="h-3.5 w-3.5" />
            Courtroom Clerk · {phase.sectionTitle}
          </span>
          {hasEarnedSeal && (
            <span className="rounded-[2px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] px-1.5 py-0.5 font-mono-citation text-[8.5px] text-[#9A9286]">
              Faded Guide (Experienced Scholar)
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onToggleCoach}
          className="inline-flex items-center gap-1 rounded-[2px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] px-2 py-0.5 font-mono-citation text-[9px] text-[#9A9286] transition hover:text-[#EFEAE0]"
        >
          <EyeOff className="h-3 w-3" /> Hide Clerk
        </button>
      </div>

      <p className="mt-2 leading-relaxed text-[#EFEAE0]/90">{phase.clerkCoachText}</p>

      <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] text-[#9A9286]">
        <span>Procedural Basis: {phase.ruleReference}</span>
        {ruleNeedsVerify && (
          <SourceStatusBadge
            status="TODO-verify"
            customLabel="Rule Citation TODO-verify"
            title="Exact Supreme Court Rules Order/Rule & Practice circular pending primary verification"
          />
        )}
      </div>
    </aside>
  );
}
