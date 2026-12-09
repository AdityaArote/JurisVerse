"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { CASE_LIST } from "@/app/data/cases";
import { getRankForXp } from "@/app/data/ranks";
import {
  computeConceptAccuracyRows,
  computePostTestMetrics,
  getRecommendedNextStep,
  getWeakConceptAreas,
} from "@/app/lib/analyticsHelpers";
import { MILESTONE_BADGES } from "@/app/lib/badges";
import { serializeProfileForExport } from "@/app/lib/profileTransfer";
import type { StudentProfile } from "@/app/types/case";
import { GradientButton } from "@/app/components/ui/gradient-button";
import {
  Activity,
  Award,
  CheckCircle2,
  Cloud,
  Compass,
  Download,
  FileDown,
  FileUp,
  Layers,
  RotateCcw,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

interface DossierModalProps {
  open: boolean;
  onClose: () => void;
  profile: StudentProfile;
  onOpenReview: () => void;
  onOpenDiagnostic: (kind: "pre" | "post") => void;
  onOpenSwitchProfile?: () => void;
  onClearGuestProgress: () => void;
  onImportProfile?: (rawJson: string) => { ok: boolean; message: string };
}

export function DossierModal({
  open,
  onClose,
  profile,
  onOpenReview,
  onOpenDiagnostic,
  onOpenSwitchProfile,
  onClearGuestProgress,
  onImportProfile,
}: DossierModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [transferStatus, setTransferStatus] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  if (!open) return null;

  const rank = getRankForXp(profile.xp);
  const completedCount = Object.values(profile.completedCases).filter(
    (c) => c?.masteryAchieved
  ).length;
  const totalCasesFinished = Object.keys(profile.completedCases).length;
  const postMetrics = computePostTestMetrics(profile);
  const conceptRows = computeConceptAccuracyRows(profile);
  const weakAreas = getWeakConceptAreas(conceptRows, profile);
  const nextStep = getRecommendedNextStep(profile);

  const a = profile.analytics;
  const accuracy =
    a.totalQuestionsAnswered > 0
      ? Math.round((a.totalCorrect / a.totalQuestionsAnswered) * 100)
      : 0;
  const avgSec =
    a.totalQuestionsAnswered > 0
      ? Math.round(a.totalTimeMs / a.totalQuestionsAnswered / 1000)
      : 0;
  const misconceptionsCount = profile.reviewQueue.filter(
    (r) => r.misconceptionFlagged
  ).length;

  const handleExportJson = () => {
    const payload = serializeProfileForExport(profile);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `jurisverse-progress-${profile.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setTransferStatus({
      ok: true,
      message: "Exported validated v2 progress JSON.",
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !onImportProfile) return;
    if (file.size > 1_000_000) {
      setTransferStatus({
        ok: false,
        message: "Import rejected: file exceeds 1 MB limit.",
      });
      return;
    }
    const text = await file.text();
    const res = onImportProfile(text);
    setTransferStatus(res);
  };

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
              {profile.nickname}
            </h2>
            <p className="mt-1 text-xs text-[#9A9286]">
              {profile.institution} · Mode: {profile.preferredMode.toUpperCase()}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {onOpenSwitchProfile && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSwitchProfile();
                }}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(194,162,109,0.45)] bg-[#12100E] px-3 py-1.5 font-mono-citation text-[10px] text-[#C2A26D] transition hover:border-[#C2A26D] hover:bg-[#C2A26D] hover:text-[#12100E]"
              >
                <Users className="h-3.5 w-3.5" />
                Switch Scholar
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dossier"
              className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-2 text-[#9A9286] transition hover:border-[rgba(239,234,224,0.3)] hover:text-[#EFEAE0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Stat Strip */}
        <div className="mt-5 grid grid-cols-3 divide-x divide-[rgba(239,234,224,0.14)] rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E]">
          <div className="p-3.5 text-center">
            <div className="font-serif-display text-2xl font-normal text-[#EFEAE0]">
              {profile.xp}
            </div>
            <div className="font-mono-citation mt-1 text-[10px] text-[#9A9286]">
              Reasoning XP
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
              Cases Mastered (≥80%)
            </div>
          </div>
        </div>

        {/* Analytics & Calibration Telemetry */}
        <div className="mt-6 rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-mono-citation text-[#C2A26D]">
              <Activity className="h-3.5 w-3.5" />
              Learning Analytics &amp; Calibration
            </h3>
            <div className="flex items-center gap-2">
              <GradientButton
                type="button"
                size="header"
                onClick={() => {
                  onClose();
                  onOpenReview();
                }}
              >
                <Layers className="h-3 w-3 text-[#C2A26D]" />
                Chambers Review ({profile.reviewQueue.length})
              </GradientButton>
              <button
                type="button"
                disabled={Boolean(a.preTest) && postMetrics.unlockedCount === 0}
                onClick={() => {
                  onClose();
                  onOpenDiagnostic(a.preTest ? "post" : "pre");
                }}
                title={
                  a.preTest && postMetrics.unlockedCount === 0
                    ? `Complete at least 1 case to unlock Post-Test items (0/${postMetrics.totalQuestions})`
                    : undefined
                }
                className="rounded-[2px] border border-[rgba(239,234,224,0.2)] px-2.5 py-1 font-mono-citation text-[9px] text-[#EFEAE0] hover:border-[#C2A26D] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {a.preTest
                  ? a.postTest
                    ? `Retake Post-Test (${postMetrics.unlockedCount}/${postMetrics.totalQuestions} unlocked)`
                    : postMetrics.unlockedCount > 0
                    ? `Take Post-Test (${postMetrics.unlockedCount}/${postMetrics.totalQuestions} unlocked)`
                    : `Post-Test Locked (0/${postMetrics.totalQuestions})`
                  : "Take Pre-Test"}
              </button>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-[2px] bg-[#1B1815] p-2.5">
              <div className="font-mono-citation text-[9px] text-[#9A9286]">Accuracy</div>
              <div className="mt-1 text-base font-medium text-[#EFEAE0]">
                {accuracy}% ({a.totalCorrect}/{a.totalQuestionsAnswered})
              </div>
            </div>
            <div className="rounded-[2px] bg-[#1B1815] p-2.5">
              <div className="font-mono-citation text-[9px] text-[#9A9286]">Avg Time / Q</div>
              <div className="mt-1 text-base font-medium text-[#EFEAE0]">
                {avgSec > 0 ? `${avgSec}s` : "—"}
              </div>
            </div>
            <div className="rounded-[2px] bg-[#1B1815] p-2.5">
              <div className="font-mono-citation text-[9px] text-[#9A9286]">
                Confident Wrong
              </div>
              <div className="mt-1 text-base font-medium text-[#e6b8af]">
                {a.confidentWrong} ({misconceptionsCount} queued)
              </div>
            </div>
            <div className="rounded-[2px] bg-[#1B1815] p-2.5">
              <div className="font-mono-citation text-[9px] text-[#9A9286]">
                Pre → Post Gain
              </div>
              <div className="mt-1 text-sm font-medium text-[#C2A26D]">
                {postMetrics.gainOnUnlocked !== null
                  ? `${postMetrics.gainOnUnlocked >= 0 ? `+${postMetrics.gainOnUnlocked}` : postMetrics.gainOnUnlocked} (${postMetrics.preUnlockedCorrect}→${postMetrics.postUnlockedCorrect} on ${postMetrics.matchedAnsweredCount}/${postMetrics.totalQuestions} unlocked)`
                  : a.preTest
                    ? `Pre: ${a.preTest.score}/${a.preTest.total} (${postMetrics.unlockedCount}/${postMetrics.totalQuestions} unlocked)`
                    : "Not tested"}
              </div>
            </div>
          </div>

          {/* Recommended Next Step */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[2px] border border-[rgba(194,162,109,0.35)] bg-[#1B1815] p-3">
            <div className="space-y-0.5 text-xs">
              <div className="flex items-center gap-1.5 font-mono-citation text-[9.5px] text-[#C2A26D]">
                <Compass className="h-3.5 w-3.5" /> Recommended Next Step
              </div>
              <div className="font-medium text-[#EFEAE0]">{nextStep.title}</div>
              <p className="text-[11px] text-[#9A9286]">{nextStep.description}</p>
            </div>
            {nextStep.kind === "review" && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenReview();
                }}
                className="rounded-[3px] bg-[#EFEAE0] px-3 py-1.5 text-[11px] font-medium text-[#12100E] hover:bg-[#C2A26D]"
              >
                Open Review →
              </button>
            )}
            {nextStep.kind === "case" && (
              <Link
                href={`/cases/${nextStep.slug}`}
                onClick={onClose}
                className="rounded-[3px] bg-[#EFEAE0] px-3 py-1.5 text-[11px] font-medium text-[#12100E] hover:bg-[#C2A26D]"
              >
                Open Case →
              </Link>
            )}
            {nextStep.kind === "post_test" && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenDiagnostic("post");
                }}
                className="rounded-[3px] bg-[#EFEAE0] px-3 py-1.5 text-[11px] font-medium text-[#12100E] hover:bg-[#C2A26D]"
              >
                Open Post-Test →
              </button>
            )}
          </div>

          {/* Per-ConceptTag Accuracy Bars & Weak Areas */}
          <div className="mt-3 rounded-[2px] border border-[rgba(239,234,224,0.1)] bg-[#1B1815] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono-citation text-[9.5px] text-[#9A9286]">
              <span>Accuracy by Constitutional Doctrine (ConceptTag)</span>
              {weakAreas.length > 0 && (
                <span className="text-[#e6b8af]">
                  Weak focus: {weakAreas.map((w) => w.tag).join(", ")}
                </span>
              )}
            </div>
            {conceptRows.length === 0 ? (
              <p className="mt-1.5 text-[11px] text-[#9A9286]">
                Answer Transfer or Chambers Review questions to populate per-doctrine accuracy bars.
              </p>
            ) : (
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {conceptRows.map((row) => (
                  <div key={row.tag} className="space-y-1 text-[11px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[#EFEAE0]">{row.label}</span>
                      <span
                        className={`font-mono-citation text-[10px] ${
                          row.accuracyPct < 75 ? "text-[#e6b8af]" : "text-[#84b891]"
                        }`}
                      >
                        {row.accuracyPct}% ({row.correct}/{row.answered})
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-[1px] bg-[#12100E]">
                      <div
                        className={`h-full transition-all ${
                          row.accuracyPct < 75 ? "bg-[#b55a4a]" : "bg-[#C2A26D]"
                        }`}
                        style={{ width: `${row.accuracyPct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Milestone Badges */}
        <div className="mt-6">
          <h3 className="flex items-center gap-2 font-mono-citation text-[#9A9286]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#C2A26D]" />
            Mastery &amp; Practice Milestones
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {MILESTONE_BADGES.map((mb) => {
              const earned = profile.badges.includes(mb.title);
              return (
                <div
                  key={mb.title}
                  className={`rounded-[3px] border p-3.5 text-left ${
                    earned
                      ? "border-[rgba(194,162,109,0.5)] bg-[#12100E]"
                      : "border-[rgba(239,234,224,0.1)] bg-[#12100E]/50 opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#EFEAE0]">
                      {mb.title}
                    </span>
                    {earned && <CheckCircle2 className="h-3.5 w-3.5 text-[#C2A26D]" />}
                  </div>
                  <p className="mt-1 text-[11px] text-[#9A9286]">{mb.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Constitutional Seals */}
        <div className="mt-6">
          <h3 className="flex items-center gap-2 font-mono-citation text-[#9A9286]">
            <Award className="h-3.5 w-3.5 text-[#C2A26D]" />
            Constitutional Seals (≥ 80% Mastery)
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {CASE_LIST.map((item, idx) => {
              const unlocked = profile.badges.includes(item.badgeTitle);
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={item.slug}
                  className={`rounded-[3px] border p-3.5 text-left transition ${unlocked
                      ? "border-[rgba(194,162,109,0.5)] bg-[#12100E]"
                      : "border-[rgba(239,234,224,0.1)] bg-[#12100E]/50 opacity-60"
                    }`}
                >
                  <div className="flex items-center justify-between font-mono-citation text-[10px]">
                    <span className={unlocked ? "text-[#C2A26D]" : "text-[#9A9286]"}>
                      {num}
                    </span>
                    <Award
                      className={`h-3.5 w-3.5 ${unlocked ? "text-[#C2A26D]" : "text-[#9A9286]/50"
                        }`}
                    />
                  </div>
                  <div className="font-serif-display mt-2 text-base font-medium leading-tight text-[#EFEAE0]">
                    {item.badgeTitle}
                  </div>
                  <div className="mt-1 text-[11px] text-[#9A9286]">
                    {unlocked ? "Conferred" : "Score ≥ 80%"}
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
                      {rec?.masteryAchieved && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#C2A26D]" />
                      )}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#9A9286]">
                      <span>
                        {rec
                          ? `Best: ${rec.bestScore}/${rec.totalQuestions} (${rec.accuracyPct}%)`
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

        {/* Export & Validated Import Progress */}
        <div className="mt-5 rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                Portability &amp; Backup ({totalCasesFinished}/{CASE_LIST.length} cases started)
              </div>
              <p className="mt-0.5 text-[11px] text-[#9A9286]">
                Export or restore versioned JSON progress (schema v2 validated on import).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(239,234,224,0.2)] bg-[#1B1815] px-3 py-1.5 text-xs font-medium text-[#EFEAE0] transition hover:border-[#C2A26D]"
              >
                <FileDown className="h-3.5 w-3.5 text-[#C2A26D]" /> Export JSON
              </button>
              {onImportProfile && (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportFile}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(194,162,109,0.5)] bg-[#1B1815] px-3 py-1.5 text-xs font-medium text-[#C2A26D] transition hover:bg-[#C2A26D] hover:text-[#12100E]"
                  >
                    <FileUp className="h-3.5 w-3.5" /> Import JSON
                  </button>
                </>
              )}
            </div>
          </div>
          {transferStatus && (
            <p
              className={`mt-2 text-[11px] ${
                transferStatus.ok ? "text-[#84b891]" : "text-[#e6b8af]"
              }`}
            >
              {transferStatus.message}
            </p>
          )}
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
