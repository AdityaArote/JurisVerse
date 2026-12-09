"use client";

import { AlertCircle } from "lucide-react";

interface UnverifiedBadgeProps {
  label?: string;
  title?: string;
  className?: string;
}

export function UnverifiedBadge({
  label = "Unverified",
  title = "TODO-verify against primary Supreme Court judgment report or Supreme Court Rules",
  className = "",
}: UnverifiedBadgeProps) {
  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1 rounded-[2px] border border-[#C2A26D]/45 bg-[#C2A26D]/10 px-1.5 py-0.5 font-mono-citation text-[9px] font-medium text-[#C2A26D] ${className}`}
    >
      <AlertCircle className="h-2.5 w-2.5 shrink-0" />
      <span>{label}</span>
    </span>
  );
}
