"use client";

import { useState } from "react";
import Image from "next/image";
import type { CameraPreset } from "@/app/types/case";
import { BookOpen, Gavel, Landmark, Mic, Scale } from "lucide-react";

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
    detail:
      "Raised carved Burmese teak dais beneath the gold-leaf Lion Capital of Ashoka and tufted obsidian-leather judicial seats.",
    xPercent: 50,
    yPercent: 54,
    icon: "bench",
  },
  {
    id: "portrait-left",
    preset: "petitioner",
    label: "Jurist Portrait — West Pier",
    detail:
      "Picture-lit framed portrait of an eminent constitutional jurist overlooking Petitioner Counsel.",
    xPercent: 33,
    yPercent: 44,
    icon: "portrait",
  },
  {
    id: "portrait-right",
    preset: "state",
    label: "Jurist Portrait — East Pier",
    detail:
      "Framed judicial portrait flanking the single Indian Tricolour standard and Union of India counsel table.",
    xPercent: 66,
    yPercent: 44,
    icon: "portrait",
  },
  {
    id: "podium",
    preset: "podium",
    label: "Advocate’s Lectern",
    detail:
      "Carved teak argument podium illuminated under a single directional key light during oral hearings.",
    xPercent: 50,
    yPercent: 68,
    icon: "podium",
  },
  {
    id: "petitioner-desk",
    preset: "petitioner",
    label: "Petitioner Counsel Bench",
    detail:
      "Emerald-leather inlaid teak tables where Petitioner counsel advance Fundamental Rights challenges.",
    xPercent: 32,
    yPercent: 74,
    icon: "petitioner",
  },
  {
    id: "constitution",
    preset: "constitution",
    label: "Constitution of India",
    detail:
      "Gold-embossed Constitution volume displayed on a carved teak stand inside its spotlit alcove.",
    xPercent: 68,
    yPercent: 74,
    icon: "constitution",
  },
];

const VIEW_IMAGES: Record<
  CameraPreset,
  { src: string; alt: string; caption: string }
> = {
  hall: {
    src: "/images/courtroom/supreme-court.jpg",
    alt: "Wide symmetrical view of the carved Burmese teak Supreme Court chamber",
    caption: "Full Hall • Wide Establishing Perspective",
  },
  bench: {
    src: "/images/courtroom/bench.jpg",
    alt: "Raised carved Burmese teak judges' bench with tufted black leather chairs and brass lamps",
    caption: "Constitution Bench • Five-Judge Dais",
  },
  podium: {
    src: "/images/courtroom/podium.jpg",
    alt: "Carved teak advocate's lectern with brass reading lamp and open brief",
    caption: "Oral Submissions • Advocate’s Lectern",
  },
  petitioner: {
    src: "/images/courtroom/counsel.jpg",
    alt: "Over-the-shoulder view across carved teak counsel tables with green leather inlays",
    caption: "Counsel Row • Petitioner & Briefs",
  },
  state: {
    src: "/images/courtroom/state.jpg",
    alt: "Union of India counsel desk with State emblem plaque and lit portrait behind",
    caption: "Union of India • Stage Right Desk",
  },
  constitution: {
    src: "/images/courtroom/constitution.jpg",
    alt: "Ornate gold-embossed leather Constitution volume on a carved teak stand in a spotlight",
    caption: "Constitutional Alcove • Primary Charter",
  },
};

function renderIcon(kind: Hotspot["icon"]) {
  switch (kind) {
    case "bench":
      return <Gavel className="h-3 w-3" />;
    case "podium":
      return <Mic className="h-3 w-3" />;
    case "constitution":
      return <BookOpen className="h-3 w-3" />;
    case "portrait":
      return <Landmark className="h-3 w-3" />;
    default:
      return <Scale className="h-3 w-3" />;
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

  const view = VIEW_IMAGES[preset];
  const isHall = preset === "hall";

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#12100E] select-none"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setParallax({ x: nx * -8, y: ny * -5 });
      }}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
    >
      {/* Subtle Parallax Architectural View Plate */}
      <div
        className="relative h-full w-full transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.03)`,
        }}
      >
        <Image
          key={view.src}
          src={view.src}
          alt={view.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 75vw"
          className="object-cover object-center transition-opacity duration-500"
          draggable={false}
        />

        {/* Museum Nocturne Edge Vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 44%, rgba(255,212,145,0.04) 0%, rgba(18,16,14,0.52) 100%)",
          }}
        />

        {/* Architectural Hotspots visible in Wide Establishing View */}
        {isHall &&
          HOTSPOTS.map((spot) => {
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
                className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-[3px] border px-2 py-1 text-[11px] font-normal backdrop-blur-md transition-all duration-200 ${
                  isSelected
                    ? "z-20 border-[#C2A26D] bg-[#12100E]/95 text-[#EFEAE0]"
                    : "z-10 border-[rgba(239,234,224,0.22)] bg-[#12100E]/78 text-[#EFEAE0] hover:border-[#C2A26D]/80"
                }`}
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-[2px] border border-[#C2A26D]/50 bg-[#1B1815] text-[#C2A26D]">
                  {renderIcon(spot.icon)}
                </span>
                <span className="hidden md:inline whitespace-nowrap">{spot.label}</span>
              </button>
            );
          })}
      </div>

      {/* Bottom Editorial Caption & Reset Trigger */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-[#12100E]/92 via-[#12100E]/55 to-transparent p-4 pb-12 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="pointer-events-auto max-w-xl">
          {activeHotspot ? (
            <div className="rounded-[3px] border border-[rgba(194,162,109,0.45)] bg-[#12100E]/92 px-3.5 py-2.5 text-[#EFEAE0] backdrop-blur-md">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-citation text-[#C2A26D]">
                  {activeHotspot.label}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveHotspot(null);
                    onSelectPreset("hall");
                  }}
                  className="text-[11px] text-[#9A9286] underline-offset-4 hover:text-[#EFEAE0] hover:underline"
                >
                  Full Hall
                </button>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#9A9286]">
                {activeHotspot.detail}
              </p>
            </div>
          ) : (
            <div className="inline-flex flex-col rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E]/82 px-3.5 py-2 text-[#EFEAE0] backdrop-blur-md">
              <span className="font-mono-citation text-[#C2A26D]">
                {view.caption}
              </span>
              <span className="font-serif-display mt-0.5 text-base font-normal sm:text-lg">
                {caseTitle}
              </span>
              <span className="text-[11px] text-[#9A9286]">{citation}</span>
            </div>
          )}
        </div>

        <span className="hidden font-mono-citation text-[10px] text-[#9A9286] sm:inline">
          {isHall ? "Select marker to inspect" : "Choose Full Hall or camera preset below"}
        </span>
      </div>
    </div>
  );
}
