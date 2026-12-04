"use client";

import Link from "next/link";
import { getRankForXp } from "@/app/data/ranks";
import type { StudentProfile } from "@/app/types/case";
import { Wifi, WifiOff } from "lucide-react";

interface TopHudProps {
  profile: StudentProfile;
  onOpenDossier: () => void;
  onOpenAuth: () => void;
  onToggleOffline: () => void;
}

export function TopHud({
  profile,
  onOpenDossier,
  onOpenAuth,
  onToggleOffline,
}: TopHudProps) {
  const rank = getRankForXp(profile.xp);

  return (
    <header
      className="sticky top-0 z-40 border-b border-[rgba(239,234,224,0.14)] bg-[#12100E]/90 text-[#EFEAE0] backdrop-blur-md"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="font-serif-display shrink-0 text-2xl font-medium tracking-[-0.02em] text-[#EFEAE0] transition hover:text-[#C2A26D]"
        >
          JurisVerse
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-[13px] font-normal tracking-wide text-[#9A9286] md:flex"
        >
          <Link href="/" className="transition hover:text-[#EFEAE0]">
            Courtroom
          </Link>
          <Link href="/#cases" className="transition hover:text-[#EFEAE0]">
            Cases
          </Link>
          <Link href="/privacy" className="transition hover:text-[#EFEAE0]">
            Archive
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleOffline}
            title="Toggle Offline Case Mode"
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(239,234,224,0.14)] px-2.5 py-1.5 font-mono-citation text-[10px] text-[#9A9286] transition hover:border-[rgba(239,234,224,0.3)] hover:text-[#EFEAE0]"
          >
            {profile.offlineMode ? (
              <>
                <WifiOff className="h-3 w-3 text-[#C2A26D]" />
                <span className="hidden sm:inline text-[#C2A26D]">Offline</span>
              </>
            ) : (
              <>
                <Wifi className="h-3 w-3" />
                <span className="hidden sm:inline">Online</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenDossier}
            className="rounded-[3px] border border-[rgba(239,234,224,0.14)] px-3 py-1.5 text-xs font-medium text-[#EFEAE0] transition hover:border-[rgba(194,162,109,0.5)] hover:text-[#C2A26D]"
          >
            <span className="hidden sm:inline">Dossier · Lv.{rank.level}</span>
            <span className="sm:hidden">Dossier</span>
          </button>

          <button
            type="button"
            onClick={onOpenAuth}
            className="rounded-[3px] border border-[rgba(239,234,224,0.22)] px-3.5 py-1.5 text-xs font-medium text-[#EFEAE0] transition hover:border-[#C2A26D]/60 hover:bg-[#1B1815]"
          >
            {profile.isGuest ? "Sign In" : profile.name.split(" ")[0]}
          </button>
        </div>
      </div>
    </header>
  );
}

