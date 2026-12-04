"use client";

import { useState } from "react";
import type { CameraPreset } from "@/app/types/case";
import { PhotorealisticStage } from "./PhotorealisticStage";
import { Courtroom3DCanvas } from "./Courtroom3DCanvas";

export const CAMERA_PRESET_LABELS: { id: CameraPreset; label: string }[] = [
  { id: "hall", label: "Full Hall" },
  { id: "bench", label: "Bench" },
  { id: "podium", label: "Podium" },
  { id: "petitioner", label: "Counsel" },
  { id: "state", label: "State" },
  { id: "constitution", label: "Constitution" },
];

interface CourtroomViewportProps {
  preset: CameraPreset;
  onChangePreset: (preset: CameraPreset) => void;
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
  caseTitle,
  citation,
  compact = false,
  heroMode = false,
  fullHeight = false,
  minimalHero = false,
}: CourtroomViewportProps) {
  const [viewMode, setViewMode] = useState<"3d" | "realistic">("3d");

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
      {/* In case workspace (not minimalHero), display single bottom-center translucent camera bar */}
      {!minimalHero && (
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex flex-wrap items-center justify-center gap-2 px-3">
          <nav
            aria-label="Camera Presets"
            className="pointer-events-auto no-scrollbar flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#12100E]/82 px-2.5 py-1.5 backdrop-blur-md"
          >
            {CAMERA_PRESET_LABELS.map((item, idx) => (
              <span key={item.id} className="inline-flex items-center">
                {idx > 0 && (
                  <span className="mx-1.5 text-[10px] text-[#9A9286]/50" aria-hidden="true">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onChangePreset(item.id)}
                  className={`shrink-0 text-[11px] font-medium tracking-wide transition ${
                    preset === item.id
                      ? "text-[#EFEAE0] underline decoration-[#C2A26D] underline-offset-4"
                      : "text-[#9A9286] hover:text-[#EFEAE0]"
                  }`}
                >
                  {item.label}
                </button>
              </span>
            ))}
            <span className="mx-1.5 text-[10px] text-[#9A9286]/50" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setViewMode(viewMode === "3d" ? "realistic" : "3d")}
              className="shrink-0 text-[11px] font-medium text-[#C2A26D] hover:text-[#EFEAE0]"
            >
              {viewMode === "3d" ? "Photo View" : "3D View"}
            </button>
          </nav>
        </div>
      )}

      <div className={viewMode === "3d" ? "h-full w-full" : "hidden"}>
        <Courtroom3DCanvas preset={preset} heroMode={heroMode} paused={viewMode !== "3d"} />
      </div>
      {viewMode === "realistic" && (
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
