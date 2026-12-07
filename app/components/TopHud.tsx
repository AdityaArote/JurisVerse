"use client";

import Link from "next/link";
import { getRankForXp } from "@/app/data/ranks";
import type { StudentProfile } from "@/app/types/case";
import { JurisVerseNav } from "./JurisVerseNav";
import { GradientButton } from "./ui/gradient-button";
import { Layers, Wifi, WifiOff } from "lucide-react";

const CASE_NAV_ITEMS = [
  { label: "Courtroom", href: "/" },
  { label: "Cases", href: "/#cases" },
  { label: "Doctrine Map", href: "/#doctrine-map" },
];

interface TopHudProps {
  profile: StudentProfile;
  onOpenDossier: () => void;
  onOpenAuth: () => void;
  onOpenReview: () => void;
  onToggleOffline: () => void;
}

export function TopHud({
  profile,
  onOpenDossier,
  onOpenAuth,
  onOpenReview,
  onToggleOffline,
}: TopHudProps) {
  const rank = getRankForXp(profile.xp);
  const dueCount = profile.reviewQueue.length;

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

        <JurisVerseNav
          items={CASE_NAV_ITEMS}
          activeHref="/"
          className="hidden md:inline-flex"
        />

        <div className="flex items-center gap-2 sm:gap-2.5">
          <GradientButton
            type="button"
            size="header"
            onClick={onOpenReview}
          >
            <Layers className="h-3 w-3 text-[#C2A26D]" />
            <span className="hidden sm:inline">Chambers Review</span>
            {dueCount > 0 && (
              <span className="rounded-[2px] bg-[#C2A26D]/25 px-1.5 py-0.5 text-[9px] text-[#EFEAE0]">
                {dueCount}
              </span>
            )}
          </GradientButton>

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
            {profile.isGuest ? "Profile" : profile.nickname.split(" ")[0]}
          </button>
        </div>
      </div>
    </header>
  );
}
