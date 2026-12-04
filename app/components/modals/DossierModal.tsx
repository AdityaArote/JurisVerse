"use client";

import Link from "next/link";
import { CASE_LIST } from "@/app/data/cases";
import { getRankForXp } from "@/app/data/ranks";
import type { StudentProfile } from "@/app/types/case";
import { Award, CheckCircle2, Cloud, Download, RotateCcw, X } from "lucide-react";

interface DossierModalProps {
  open: boolean;
  onClose: () => void;
  profile: StudentProfile;
  onClearGuestProgress: () => void;
}

export function DossierModal({
  open,
  onClose,
  profile,
  onClearGuestProgress,
}: DossierModalProps) {
  if (!open) return null;

  const rank = getRankForXp(profile.xp);
  const completedCount = Object.keys(profile.completedCases).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12100E]/85 p-4 backdrop-blur-md"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
        onMouseDown={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-6 text-[#EFEAE0] shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-5">
          <div>
            <span className="font-mono-citation text-[#C2A26D]">
              Scholar Legal Dossier
            </span>
            <h2
              id="dossier-title"
              className="font-serif-display mt-1.5 text-3xl font-normal tracking-[-0.02em] text-[#EFEAE0]"
            >
              {profile.name}
            </h2>
            <p className="mt-1 text-xs text-[#9A9286]">
              {profile.institution} · {profile.email}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-2 text-[#9A9286] transition hover:border-[rgba(239,234,224,0.3)] hover:text-[#EFEAE0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Stat Strip (Lv / XP / Cases Mastered cleanly inside Dossier) */}
        <div className="mt-5 grid grid-cols-3 divide-x divide-[rgba(239,234,224,0.14)] rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E]">
          <div className="p-3.5 text-center">
            <div className="font-serif-display text-2xl font-normal text-[#EFEAE0]">
              {profile.xp}
            </div>
            <div className="font-mono-citation mt-1 text-[10px] text-[#9A9286]">
              Total XP
            </div>
          </div>
          <div className="p-3.5 text-center">
            <div className="font-serif-display text-2xl font-normal text-[#C2A26D]">
              Lv.{rank.level}
            </div>
            <div className="font-mono-citation mt-1 text-[10px] text-[#9A9286]">
              {rank.title}
            </div>
          </div>
          <div className="p-3.5 text-center">
            <div className="font-serif-display text-2xl font-normal text-[#EFEAE0]">
              {completedCount}/{CASE_LIST.length}
            </div>
            <div className="font-mono-citation mt-1 text-[10px] text-[#9A9286]">
              Cases Mastered
            </div>
          </div>
        </div>

        {/* Constitutional Seals */}
        <div className="mt-6">
          <h3 className="flex items-center gap-2 font-mono-citation text-[#9A9286]">
            <Award className="h-3.5 w-3.5 text-[#C2A26D]" />
            Constitutional Seals
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {CASE_LIST.map((item, idx) => {
              const unlocked = profile.badges.includes(item.badgeTitle);
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={item.slug}
                  className={`rounded-[3px] border p-3.5 text-left transition ${
                    unlocked
                      ? "border-[rgba(194,162,109,0.5)] bg-[#12100E]"
                      : "border-[rgba(239,234,224,0.1)] bg-[#12100E]/50 opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-citation text-[10px]">
                    <span className={unlocked ? "text-[#C2A26D]" : "text-[#9A9286]"}>
                      {num}
                    </span>
                    <Award
                      className={`h-3.5 w-3.5 ${
                        unlocked ? "text-[#C2A26D]" : "text-[#9A9286]/50"
                      }`}
                    />
                  </div>
                  <div className="font-serif-display mt-2 text-base font-medium leading-tight text-[#EFEAE0]">
                    {item.badgeTitle}
                  </div>
                  <div className="mt-1 text-[11px] text-[#9A9286]">
                    {unlocked ? "Conferred" : "Score 3/4 in Quiz"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Case Mastery List */}
        <div className="mt-6">
          <h3 className="font-mono-citation text-[#9A9286]">
            Case Mastery &amp; Offline Record
          </h3>
          <div className="mt-3 divide-y divide-[rgba(239,234,224,0.14)] rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E]">
            {CASE_LIST.map((item) => {
              const rec = profile.completedCases[item.slug];
              const isOff = profile.offlinePacks.includes(item.slug);
              return (
                <div
                  key={item.slug}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                >
                  <div>
                    <div className="flex items-center gap-2 font-serif-display text-lg font-normal text-[#EFEAE0]">
                      <span>{item.name}</span>
                      {rec && <CheckCircle2 className="h-3.5 w-3.5 text-[#C2A26D]" />}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#9A9286]">
                      <span>
                        {rec
                          ? `Best Score: ${rec.bestScore}/4 (${rec.stars}/3 stars)`
                          : "Unheard"}
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        {isOff ? (
                          <>
                            <Download className="h-3 w-3 text-[#C2A26D]" /> Cached Offline
                          </>
                        ) : (
                          <>
                            <Cloud className="h-3 w-3" /> Online
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                  <Link
                    href={`/cases/${item.slug}`}
                    onClick={onClose}
                    className="rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] px-3 py-1.5 text-xs font-medium text-[#EFEAE0] transition hover:border-[#C2A26D]/60 hover:text-[#C2A26D]"
                  >
                    Enter Hearing
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {profile.isGuest && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] px-4 py-3">
            <p className="text-xs text-[#9A9286]">
              Guest records are retained locally on this device only.
            </p>
            <button
              type="button"
              onClick={onClearGuestProgress}
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(239,234,224,0.18)] px-3 py-1.5 text-xs font-medium text-[#EFEAE0] transition hover:border-[#C2A26D] hover:text-[#C2A26D]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Guest Data
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

