"use client";

import { useEffect, useState } from "react";
import type { CameraPreset } from "@/app/types/case";
import {
  PRESET_TO_SHOT_ID,
  SHOT_LIBRARY,
  SHOT_TO_PRESET,
  SHOTS_MENU_PRIMARY,
  type ShotId,
} from "@/data/courtroom/shots";
import { PhotorealisticStage } from "./PhotorealisticStage";
import { Courtroom3DCanvas } from "./Courtroom3DCanvas";
import { Camera, ChevronDown, Compass } from "lucide-react";

export const CAMERA_PRESET_LABELS: { id: CameraPreset; label: string }[] = [
  { id: "hall", label: "Full Hall" },
  { id: "bench", label: "Bench" },
  { id: "podium", label: "Podium" },
  { id: "petitioner", label: "Counsel" },
  { id: "state", label: "State" },
  { id: "constitution", label: "Constitution" },
];

const EXTRA_DIRECTOR_SHOTS: ShotId[] = [
  "gallery_reverse",
  "judgment_wide",
  "judge_closeup_4",
  "judge_closeup_1",
  "judge_closeup_2",
  "judge_closeup_3",
  "judge_closeup_5",
  "judge_closeup_6",
  "judge_closeup_7",
];

interface CourtroomViewportProps {
  preset: CameraPreset;
  onChangePreset: (preset: CameraPreset) => void;
  shotId?: ShotId;
  onSelectShot?: (shotId: ShotId) => void;
  freeLook?: boolean;
  onToggleFreeLook?: () => void;
  autoMode?: boolean;
  reducedMotion?: boolean;
  longSpeechActive?: boolean;
  speakerHoldMs?: number;
  caseTitle: string;
  citation: string;
  compact?: boolean;
  heroMode?: boolean;
  fullHeight?: boolean;
  minimalHero?: boolean;
}

export function CourtroomViewport({
  preset,
  onChangePreset,
  shotId,
  onSelectShot,
  freeLook = false,
  onToggleFreeLook,
  autoMode = true,
  reducedMotion = false,
  longSpeechActive = false,
  speakerHoldMs = 500,
  caseTitle,
  citation,
  compact = false,
  heroMode = false,
  fullHeight = false,
  minimalHero = false,
}: CourtroomViewportProps) {
  const [viewMode, setViewMode] = useState<"3d" | "realistic">("3d");
  const [userOverrodeMode, setUserOverrodeMode] = useState(false);
  const [autoFallbackReason, setAutoFallbackReason] = useState<string | null>(null);
  const [benchShotsOpen, setBenchShotsOpen] = useState(false);

  // Auto-switch to lightweight 2D PhotorealisticStage on low-memory or reduced-motion devices
  useEffect(() => {
    if (userOverrodeMode || typeof window === "undefined") return;
    const nav = window.navigator as Navigator & { deviceMemory?: number };
    const prefersReduced =
      reducedMotion ||
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    const lowMemory =
      typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
    const lowCores =
      typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2;

    let webglOk = true;
    try {
      const probe = document.createElement("canvas");
      webglOk = Boolean(
        probe.getContext("webgl2") || probe.getContext("webgl")
      );
    } catch {
      webglOk = false;
    }

    let reason: string | null = null;
    if (prefersReduced) reason = "Reduced-motion preference active";
    else if (lowMemory) reason = "Low-memory device detected";
    else if (lowCores) reason = "Low-CPU device detected";
    else if (!webglOk) reason = "WebGL unavailable";

    const frame = window.requestAnimationFrame(() => {
      setAutoFallbackReason(reason);
      setViewMode(reason ? "realistic" : "3d");
    });
    return () => window.cancelAnimationFrame(frame);
  }, [reducedMotion, userOverrodeMode]);

  const activeShotId = shotId ?? PRESET_TO_SHOT_ID[preset];

  const handleSelectShot = (nextShotId: ShotId) => {
    setBenchShotsOpen(false);
    if (onSelectShot) {
      onSelectShot(nextShotId);
    }
    const mappedPreset = SHOT_TO_PRESET[nextShotId];
    if (mappedPreset) {
      onChangePreset(mappedPreset);
    }
  };

  const heightClass = fullHeight
    ? "h-full"
    : compact
    ? "h-[280px] sm:h-[340px]"
    : "h-[340px] sm:h-[440px] lg:h-[500px]";

  return (
    <section
      aria-label="Supreme Court Interactive 3D Chamber"
      className={`relative overflow-hidden bg-[#12100E] ${
        fullHeight
          ? "border-0 rounded-none"
          : "rounded-[4px] border border-[rgba(239,234,224,0.14)]"
      } ${heightClass}`}
    >
      {/* Directed Shots + Free Look Controls in Case Workspace */}
      {!minimalHero && (
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex flex-col items-center justify-center gap-2 px-3">
          {benchShotsOpen && (
            <div className="pointer-events-auto flex max-w-2xl flex-wrap justify-center gap-1.5 rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#12100E]/92 p-2 backdrop-blur-md">
              {EXTRA_DIRECTOR_SHOTS.map((sId) => {
                const s = SHOT_LIBRARY[sId];
                const active = activeShotId === sId;
                return (
                  <button
                    key={sId}
                    type="button"
                    onClick={() => handleSelectShot(sId)}
                    className={`rounded-[2px] border px-2 py-1 text-[10px] font-medium transition ${
                      active
                        ? "border-[#C2A26D] bg-[#1B1815] text-[#C2A26D]"
                        : "border-[rgba(239,234,224,0.12)] text-[#9A9286] hover:text-[#EFEAE0]"
                    }`}
                  >
                    {s.shortLabel}
                  </button>
                );
              })}
            </div>
          )}

          <nav
            aria-label="Shots Menu"
            className="pointer-events-auto no-scrollbar flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#12100E]/86 px-3 py-1.5 backdrop-blur-md"
          >
            <span className="mr-1 hidden items-center gap-1 font-mono-citation text-[9px] text-[#C2A26D] sm:inline-flex">
              <Camera className="h-3 w-3" />
              {autoMode ? "Auto" : "Manual (8s)"}
            </span>
            <span
              className="mx-1 hidden text-[10px] text-[#9A9286]/40 sm:inline"
              aria-hidden="true"
            >
              |
            </span>

            {SHOTS_MENU_PRIMARY.map((sId, idx) => {
              const shot = SHOT_LIBRARY[sId];
              const isSelected = activeShotId === sId;
              return (
                <span key={sId} className="inline-flex shrink-0 items-center">
                  {idx > 0 && (
                    <span
                      className="mx-1.5 text-[10px] text-[#9A9286]/50"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleSelectShot(sId)}
                    className={`shrink-0 text-[11px] font-medium tracking-wide transition ${
                      isSelected
                        ? "text-[#EFEAE0] underline decoration-[#C2A26D] underline-offset-4"
                        : "text-[#9A9286] hover:text-[#EFEAE0]"
                    }`}
                  >
                    {shot.shortLabel}
                  </button>
                </span>
              );
            })}

            <span className="mx-1.5 text-[10px] text-[#9A9286]/50" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => setBenchShotsOpen((v) => !v)}
              className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-medium text-[#9A9286] hover:text-[#EFEAE0]"
            >
              <span>Shots</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform ${benchShotsOpen ? "rotate-180" : ""}`}
              />
            </button>

            {onToggleFreeLook && (
              <>
                <span
                  className="mx-1.5 text-[10px] text-[#9A9286]/50"
                  aria-hidden="true"
                >
                  |
                </span>
                <button
                  type="button"
                  onClick={onToggleFreeLook}
                  aria-pressed={freeLook}
                  title="Toggle clamped Free Look orbit (±35° horizontal, ±15° vertical)"
                  className={`inline-flex shrink-0 items-center gap-1 rounded-[2px] border px-2 py-0.5 text-[10px] font-medium transition ${
                    freeLook
                      ? "border-[#C2A26D] bg-[#C2A26D]/15 text-[#C2A26D]"
                      : "border-[rgba(239,234,224,0.14)] text-[#9A9286] hover:text-[#EFEAE0]"
                  }`}
                >
                  <Compass className="h-3 w-3" />
                  <span>Free Look</span>
                </button>
              </>
            )}

            <span className="mx-1.5 text-[10px] text-[#9A9286]/50" aria-hidden="true">
              |
            </span>
            {autoFallbackReason && (
              <span
                title={`${autoFallbackReason} — auto-switched to 2D stage for smooth performance.`}
                className="mr-1.5 hidden rounded-[2px] border border-[#C2A26D]/40 bg-[#1B1815] px-1.5 py-0.5 font-mono-citation text-[8.5px] text-[#C2A26D] md:inline"
              >
                2D Safe Mode
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setUserOverrodeMode(true);
                setViewMode(viewMode === "3d" ? "realistic" : "3d");
              }}
              className="shrink-0 text-[11px] font-medium text-[#C2A26D] hover:text-[#EFEAE0]"
            >
              {viewMode === "3d" ? "2D Photo View" : "3D Chamber View"}
            </button>
          </nav>
        </div>
      )}

      {minimalHero && (
        <div className="pointer-events-none absolute right-4 top-4 z-30 flex items-center gap-2">
          {autoFallbackReason && (
            <span
              title={`${autoFallbackReason} — auto-switched to 2D stage for smooth performance.`}
              className="pointer-events-auto rounded-[3px] border border-[#C2A26D]/45 bg-[#12100E]/85 px-2.5 py-1 font-mono-citation text-[9px] text-[#C2A26D] backdrop-blur-md"
            >
              2D Safe Mode
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              setUserOverrodeMode(true);
              setViewMode(viewMode === "3d" ? "realistic" : "3d");
            }}
            className="pointer-events-auto rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#12100E]/85 px-2.5 py-1 text-[11px] font-medium text-[#F3ECDD] backdrop-blur-md transition hover:border-[#C2A26D] hover:text-[#C2A26D]"
          >
            {viewMode === "3d" ? "2D Photo View" : "3D Chamber View"}
          </button>
        </div>
      )}

      {viewMode === "3d" ? (
        <div className="h-full w-full">
          <Courtroom3DCanvas
            preset={preset}
            shotId={activeShotId}
            freeLook={freeLook}
            reducedMotion={reducedMotion}
            longSpeechActive={longSpeechActive}
            speakerHoldMs={speakerHoldMs}
            heroMode={heroMode}
            paused={false}
          />
        </div>
      ) : (
        <PhotorealisticStage
          preset={preset}
          onSelectPreset={onChangePreset}
          caseTitle={caseTitle}
          citation={citation}
        />
      )}
    </section>
  );
}
