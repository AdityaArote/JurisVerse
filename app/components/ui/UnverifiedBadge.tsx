"use client";

import type { SourceVerificationLevel } from "@/app/types/case";
import { AlertCircle, BookMarked, CheckCircle2 } from "lucide-react";

interface UnverifiedBadgeProps {
  label?: string;
  title?: string;
  className?: string;
}

export function UnverifiedBadge({
  label = "Unverified · TODO-verify",
  title = "TODO-verify against primary Supreme Court judgment report or Supreme Court Rules",
  className = "",
}: UnverifiedBadgeProps) {
  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1 rounded-[2px] border border-[#b55a4a]/55 bg-[#221513] px-1.5 py-0.5 font-mono-citation text-[9px] font-medium text-[#e6b8af] ${className}`}
    >
      <AlertCircle className="h-2.5 w-2.5 shrink-0" />
      <span>{label}</span>
    </span>
  );
}

interface SourceStatusBadgeProps {
  status: SourceVerificationLevel;
  customLabel?: string;
  title?: string;
  className?: string;
}

export function SourceStatusBadge({
  status,
  customLabel,
  title,
  className = "",
}: SourceStatusBadgeProps) {
  if (status === "verified-primary") {
    return (
      <span
        title={title || "Directly linked primary constitutional, statutory, or official judgment URL in repository"}
        className={`inline-flex items-center gap-1 rounded-[2px] border border-[#5f8d6b]/60 bg-[#152019] px-1.5 py-0.5 font-mono-citation text-[9px] font-medium text-[#cfe3d3] ${className}`}
      >
        <CheckCircle2 className="h-2.5 w-2.5 shrink-0" />
        <span>{customLabel || "Verified · Primary Link"}</span>
      </span>
    );
  }

  if (status === "widely-reported-citation-pending") {
    return (
      <span
        title={title || "Widely reported doctrinal/factual summary; pinpoint AIR/SCC/SCR paragraph citation pending verification"}
        className={`inline-flex items-center gap-1 rounded-[2px] border border-[#C2A26D]/50 bg-[#C2A26D]/10 px-1.5 py-0.5 font-mono-citation text-[9px] font-medium text-[#C2A26D] ${className}`}
      >
        <BookMarked className="h-2.5 w-2.5 shrink-0" />
        <span>{customLabel || "Reported · Citation Pending"}</span>
      </span>
    );
  }

  return (
    <UnverifiedBadge
      label={customLabel || "Unverified · TODO-verify"}
      title={title}
      className={className}
    />
  );
}
