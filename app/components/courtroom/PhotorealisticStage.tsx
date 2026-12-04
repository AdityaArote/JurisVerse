"use client";

import { useState } from "react";
import Image from "next/image";
import type { CameraPreset } from "@/app/types/case";
import { BookOpen, Gavel, Landmark, Mic, Scale, Sparkles } from "lucide-react";

interface Hotspot {
  id: string;
  preset: CameraPreset;
  label: string;
  detail: string;
  xPercent: number;
  yPercent: number;
  icon: "bench" | "podium" | "petitioner" | "state" | "constitution" | "portrait";
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "bench",
    preset: "bench",
    label: "Hon’ble Constitution Bench",
    detail: "Elevated mahogany dais beneath the gilded Lion Capital of Ashoka & ‘Satyameva Jayate’.",
    xPercent: 50,
    yPercent: 42,
    icon: "bench",
  },
  {
    id: "ambedkar",
    preset: "petitioner",
    label: "Dr. B.R. Ambedkar Portrait",
    detail: "Chief Architect of the Constitution of India framing the left marble pier.",
    xPercent: 11,
    yPercent: 30,
    icon: "portrait",
  },
  {
    id: "gandhi",
    preset: "state",
    label: "Mahatma Gandhi Portrait",
    detail: "Father of the Nation overlooking the courtroom from the right marble pier.",
    xPercent: 89,
    yPercent: 30,
    icon: "portrait",
  },
  {
    id: "podium",
    preset: "podium",
    label: "Advocate Argument Podium",
    detail: "Where Senior Counsel address the Bench during oral hearings.",
    xPercent: 50,
    yPercent: 64,
    icon: "podium",
  },
  {
    id: "petitioner-desk",
    preset: "petitioner",
    label: "Petitioner’s Counsel Bench",
    detail: "Counsel advancing Fundamental Rights challenges under Articles 14, 19, 21 & 32.",
    xPercent: 22,
    yPercent: 80,
    icon: "petitioner",
  },
  {
    id: "constitution",
    preset: "constitution",
    label: "Constitution of India",
    detail: "The supreme organic law referenced on counsel tables throughout arguments.",
    xPercent: 78,
    yPercent: 84,
    icon: "constitution",
  },
];

const CAMERA_TRANSFORMS: Record<CameraPreset, { scale: number; originX: number; originY: number }> = {
  hall: { scale: 1.0, originX: 50, originY: 50 },
  bench: { scale: 1.55, originX: 50, originY: 36 },
  podium: { scale: 1.5, originX: 50, originY: 62 },
  petitioner: { scale: 1.48, originX: 22, originY: 68 },
  state: { scale: 1.48, originX: 78, originY: 68 },
  constitution: { scale: 1.72, originX: 79, originY: 85 },
};

function renderIcon(kind: Hotspot["icon"]) {
  switch (kind) {
    case "bench":
      return <Gavel className="h-3.5 w-3.5" />;
    case "podium":
      return <Mic className="h-3.5 w-3.5" />;
    case "constitution":
      return <BookOpen className="h-3.5 w-3.5" />;
    case "portrait":
      return <Landmark className="h-3.5 w-3.5" />;
    default:
      return <Scale className="h-3.5 w-3.5" />;
  }
}

interface PhotorealisticStageProps {
  preset: CameraPreset;
  onSelectPreset: (preset: CameraPreset) => void;
  caseTitle: string;
  citation: string;
}

export function PhotorealisticStage({
  preset,
  onSelectPreset,
  caseTitle,
  citation,
}: PhotorealisticStageProps) {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const cam = CAMERA_TRANSFORMS[preset];

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#120b07] select-none"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setParallax({ x: nx * -10, y: ny * -6 });
      }}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
    >
      {/* Zooming & Parallax Photorealistic Courtroom Backdrop */}
      <div
        className="relative h-full w-full transition-transform duration-700 ease-out"
        style={{
          transformOrigin: `${cam.originX}% ${cam.originY}%`,
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(${cam.scale})`,
        }}
      >
        <Image
          src="/images/courtroom/supreme-court.jpg"
          alt="Photorealistic Supreme Court of India courtroom interior"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="object-cover object-center"
          draggable={false}
        />

        {/* Warm Ambient Vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(255,214,145,0.06) 0%, rgba(10,14,24,0.45) 100%)",
          }}
        />

        {/* Interactive Architectural & Legal Hotspots */}
        {HOTSPOTS.map((spot) => {
          const isSelected = activeHotspot?.id === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => {
                setActiveHotspot(isSelected ? null : spot);
                onSelectPreset(spot.preset);
              }}
              style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              aria-label={spot.label}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md transition-all duration-200 ${
                isSelected
                  ? "z-20 scale-105 border-[#e7c270] bg-[#0e2444]/95 text-[#f9e3a8] shadow-lg"
                  : "z-10 border-[#e7c270]/60 bg-[#1a1009]/75 text-amber-50 hover:scale-105 hover:border-[#e7c270] hover:bg-[#0e2444]/90"
              }`}
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#c99d48] text-[#1a1009]">
                {renderIcon(spot.icon)}
              </span>
              <span className="hidden md:inline whitespace-nowrap">{spot.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom Caption & Active Hotspot Detail */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-[#090d16]/90 via-[#090d16]/45 to-transparent p-4 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="pointer-events-auto max-w-xl">
          {activeHotspot ? (
            <div className="rounded-xl border border-[#c99d48]/50 bg-[#0b1c36]/90 px-3.5 py-2.5 text-white backdrop-blur-md shadow-xl">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e7c270]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeHotspot.label}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveHotspot(null);
                    onSelectPreset("hall");
                  }}
                  className="text-[11px] font-semibold text-slate-300 hover:text-white"
                >
                  Reset Zoom
                </button>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {activeHotspot.detail}
              </p>
            </div>
          ) : (
            <div className="inline-flex flex-col rounded-xl border border-[#c99d48]/35 bg-[#120b07]/75 px-3.5 py-2 text-amber-50 backdrop-blur-md">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#e7c270]">
                Supreme Court of India • Virtual Chamber
              </span>
              <span className="font-serif-display text-sm font-semibold sm:text-base">
                {caseTitle}
              </span>
              <span className="text-[11px] text-amber-100/75">{citation}</span>
            </div>
          )}
        </div>

        <span className="hidden text-[11px] font-medium text-amber-100/75 sm:inline">
          Click any courtroom marker or camera preset to inspect
        </span>
      </div>
    </div>
  );
}
