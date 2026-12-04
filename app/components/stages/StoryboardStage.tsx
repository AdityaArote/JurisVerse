"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { CameraPreset, LandmarkCase, StoryPanel } from "@/app/types/case";
import {
  BookOpenCheck,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Gavel,
  LayoutGrid,
  MapPin,
  Scale,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";

interface StoryboardStageProps {
  caseItem: LandmarkCase;
  visitedScenes: number[];
  onVisitScene: (sceneNumber: number) => void;
  onFocusCamera: (preset: CameraPreset) => void;
  narration: {
    speakingId: string | null;
    supported: boolean;
    speak: (text: string, id: string) => void;
    stop: () => void;
  };
  onContinue: () => void;
}

function HeaderBadge({ panel }: { panel: StoryPanel }) {
  const tone = panel.titleTone || "gold";
  const classes =
    tone === "navy"
      ? "bg-gradient-to-r from-[#173663] to-[#264f8a] text-white border-[#89a9da]"
      : tone === "crimson"
        ? "bg-gradient-to-r from-[#6b2019] to-[#8f2e24] text-white border-[#dca195]"
        : tone === "purple"
          ? "bg-gradient-to-r from-[#523488] to-[#7451b5] text-white border-[#c3aee9]"
          : "bg-gradient-to-r from-[#f3d184] to-[#dfb155] text-[#1c1309] border-[#785721]";

  const icon =
    panel.sceneNumber === 1 ? (
      <MapPin className="h-3.5 w-3.5 shrink-0" />
    ) : panel.panelType === "questions" ? (
      <Scale className="h-3.5 w-3.5 shrink-0" />
    ) : panel.panelType === "takeaway" ? (
      <Gamepad2 className="h-3.5 w-3.5 shrink-0" />
    ) : (
      <Gavel className="h-3.5 w-3.5 shrink-0" />
    );

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-extrabold shadow-md ${classes}`}
    >
      {icon}
      <span>{panel.title || panel.sceneLabel}</span>
    </div>
  );
}

function PanelCard({
  panel,
  isSpeaking,
  onSelect,
  onSpeak,
}: {
  panel: StoryPanel;
  isSpeaking: boolean;
  onSelect: () => void;
  onSpeak: () => void;
}) {
  if (panel.panelType === "questions" || panel.panelType === "holding") {
    const isHolding = panel.panelType === "holding";
    return (
      <article
        onClick={onSelect}
        className={`parchment-card flex h-full cursor-pointer flex-col justify-between rounded-xl p-4 transition hover:-translate-y-0.5 ${isSpeaking ? "ring-2 ring-[#177f7f]" : ""
          }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <HeaderBadge panel={panel} />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSpeak();
              }}
              aria-label={`Listen to ${panel.sceneLabel}`}
              className="rounded-full border border-[#b89b68] bg-white/80 p-1.5 text-[#172030] hover:bg-white"
            >
              {isSpeaking ? <VolumeX className="h-3.5 w-3.5 text-[#a32822]" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>
          <ul className="mt-3.5 space-y-2.5 text-sm leading-snug text-[#1e1913]">
            {(panel.bullets || []).map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2 font-medium">
                {isHolding ? (
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#1c6f46]" />
                ) : (
                  <span className="mt-1 text-xs text-[#261b14]">▲</span>
                )}
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-3 text-[11px] font-semibold text-[#6a5738]">
          {isHolding ? "Binding Constitutional Ratio" : "Core Constitutional Inquiry"}
        </div>
      </article>
    );
  }

  if (panel.panelType === "takeaway") {
    return (
      <article
        onClick={onSelect}
        className={`flex h-full cursor-pointer flex-col justify-between rounded-xl border-2 border-[#392266] bg-gradient-to-br from-[#f8f5ff] via-[#efe8ff] to-[#e4d8ff] p-4 shadow-lg transition hover:-translate-y-0.5 ${isSpeaking ? "ring-2 ring-[#177f7f]" : ""
          }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <HeaderBadge panel={panel} />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSpeak();
              }}
              aria-label="Listen to Game Takeaway"
              className="rounded-full border border-[#7451b5]/40 bg-white p-1.5 text-[#392266] hover:bg-purple-50"
            >
              {isSpeaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>
          <p className="mt-4 text-sm font-bold leading-relaxed text-[#21173b]">
            {panel.dialogue}
          </p>
        </div>
        <div className="mt-4 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#523488]">
          <BookOpenCheck className="h-3.5 w-3.5" />
          Constitutional Takeaway
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={onSelect}
      className={`comic-panel group relative flex min-h-[240px] cursor-pointer flex-col justify-between overflow-hidden rounded-xl transition hover:-translate-y-0.5 ${isSpeaking ? "ring-2 ring-[#177f7f]" : ""
        }`}
    >
      <Image
        src={panel.imageSrc}
        alt={panel.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
        className="object-cover object-center transition duration-500 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/80" />

      {/* Top Strip */}
      <div className="relative z-10 flex items-start justify-between gap-2 p-2.5">
        <div>
          <HeaderBadge panel={panel} />
          {panel.location && (
            <div className="mt-1 inline-block rounded bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-amber-100 backdrop-blur-sm">
              {panel.location}
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSpeak();
          }}
          aria-label={`Narrate ${panel.sceneLabel}`}
          className="rounded-full border border-white/30 bg-black/60 p-1.5 text-white backdrop-blur-sm hover:bg-[#177f7f]"
        >
          {isSpeaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Dialogue Speech Bubbles / Outcome Box */}
      <div className="relative z-10 space-y-2 p-3">
        {panel.dialogue && panel.panelType !== "outcome" && (
          <div className="speech-bubble px-3 py-2 text-xs leading-snug">
            {panel.speaker && (
              <span className="block text-[10px] font-extrabold uppercase tracking-wide text-[#0e2444]">
                {panel.speaker}
              </span>
            )}
            <span className="font-semibold">{panel.dialogue}</span>
          </div>
        )}

        {panel.secondaryDialogue && (
          <div className="speech-bubble speech-bubble-right ml-auto max-w-[92%] px-3 py-2 text-xs leading-snug">
            {panel.secondarySpeaker && (
              <span className="block text-[10px] font-extrabold uppercase tracking-wide text-[#a32822]">
                {panel.secondarySpeaker}
              </span>
            )}
            <span className="font-semibold">{panel.secondaryDialogue}</span>
          </div>
        )}

        {panel.panelType === "outcome" && (
          <div className="rounded-lg border border-[#e7c270]/50 bg-[#0b1526]/85 p-3 text-xs leading-relaxed text-amber-50 backdrop-blur-sm">
            {panel.dialogue}
          </div>
        )}

        {!panel.dialogue && panel.calloutBadge && (
          <div className="inline-block rounded-lg border border-[#e7c270]/60 bg-[#07152b]/85 px-2.5 py-1 text-xs font-bold text-[#f9e3a8]">
            {panel.calloutBadge}
          </div>
        )}
      </div>
    </article>
  );
}

export function StoryboardStage({
  caseItem,
  visitedScenes,
  onVisitScene,
  onFocusCamera,
  narration,
  onContinue,
}: StoryboardStageProps) {
  const [viewMode, setViewMode] = useState<"grid" | "guided">("grid");
  const [activeScene, setActiveScene] = useState<1 | 2 | 3>(1);
  const [guidedIndex, setGuidedIndex] = useState(0);

  useEffect(() => {
    onVisitScene(activeScene);
  }, [activeScene, onVisitScene]);

  const panelsInScene = caseItem.storyboard.filter((p) => p.sceneNumber === activeScene);
  const activeGuidedPanel = caseItem.storyboard[guidedIndex] || caseItem.storyboard[0];

  const handleSelectPanel = (panel: StoryPanel) => {
    onFocusCamera(panel.cameraPreset);
    onVisitScene(panel.sceneNumber);
  };

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dcd2be] pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#a32822]">
            Stage 2 • Visual-Novel Storyboard & Audio Narration
          </span>
          <h2 className="font-serif-display mt-0.5 text-2xl font-bold text-[#0e2444]">
            {caseItem.shortTitle} — Case Storyboard
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-[#dcd2be] bg-[#f3ecdc] p-1">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${viewMode === "grid" ? "bg-[#0e2444] text-white" : "text-[#0e2444]"
                }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Comic Board
            </button>
            <button
              type="button"
              onClick={() => setViewMode("guided")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${viewMode === "guided" ? "bg-[#0e2444] text-white" : "text-[#0e2444]"
                }`}
            >
              <Square className="h-3.5 w-3.5" />
              Panel-by-Panel
            </button>
          </div>
        </div>
      </div>

      {viewMode === "grid" ? (
        <>
          {/* Scene Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {([1, 2, 3] as const).map((num) => {
                const visited = visitedScenes.includes(num);
                const label =
                  num === 1
                    ? "Scene 1: The Conflict"
                    : num === 2
                      ? "Scene 2: In the Supreme Court"
                      : "Scene 3: Judgment & Takeaway";
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      narration.stop();
                      setActiveScene(num);
                    }}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${activeScene === num
                      ? "border-[#c99d48] bg-[#0e2444] text-[#f9e3a8] shadow"
                      : "border-[#dcd2be] bg-white text-[#172030] hover:bg-[#f6f0e2]"
                      }`}
                  >
                    {visited ? "✓ " : ""}
                    {label}
                  </button>
                );
              })}
            </div>

            {narration.supported && (
              <button
                type="button"
                onClick={() => {
                  const combined = panelsInScene.map((p) => p.narration).join(" ");
                  narration.speak(combined, `scene-${activeScene}`);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#177f7f] bg-[#e9f6f6] px-3.5 py-2 text-xs font-bold text-[#0f5c5c] hover:bg-[#d7efef]"
              >
                {narration.speakingId === `scene-${activeScene}` ? (
                  <>
                    <VolumeX className="h-4 w-4" /> Stop Scene Narration
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" /> Narrate Scene {activeScene}
                  </>
                )}
              </button>
            )}
          </div>

          {/* Multi-panel Comic Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {panelsInScene.map((panel) => (
              <PanelCard
                key={panel.id}
                panel={panel}
                isSpeaking={narration.speakingId === panel.id}
                onSelect={() => handleSelectPanel(panel)}
                onSpeak={() => narration.speak(panel.narration, panel.id)}
              />
            ))}
          </div>

          {/* Scene Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              {activeScene > 1 && (
                <button
                  type="button"
                  onClick={() => setActiveScene((activeScene - 1) as 1 | 2 | 3)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#dcd2be] bg-white px-4 py-2 text-xs font-bold text-[#0e2444]"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous Scene
                </button>
              )}
              {activeScene < 3 && (
                <button
                  type="button"
                  onClick={() => setActiveScene((activeScene + 1) as 1 | 2 | 3)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#0e2444] px-4 py-2 text-xs font-bold text-white"
                >
                  Next Scene <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onContinue}
              className="rounded-xl bg-[#177f7f] px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-[#126868]"
            >
              Examine Counsel Arguments →
            </button>
          </div>
        </>
      ) : (
        /* Guided Panel-by-Panel Reader */
        <div className="space-y-4">
          <div className="mx-auto max-w-2xl">
            <PanelCard
              panel={activeGuidedPanel}
              isSpeaking={narration.speakingId === activeGuidedPanel.id}
              onSelect={() => handleSelectPanel(activeGuidedPanel)}
              onSpeak={() => narration.speak(activeGuidedPanel.narration, activeGuidedPanel.id)}
            />
          </div>
          <div className="mx-auto max-w-2xl rounded-xl border border-[#dcd2be] bg-[#faf4e6] p-3.5 text-sm leading-relaxed text-[#172030]">
            {activeGuidedPanel.narration}
          </div>
          <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
            <button
              type="button"
              disabled={guidedIndex === 0}
              onClick={() => {
                const next = Math.max(0, guidedIndex - 1);
                setGuidedIndex(next);
                handleSelectPanel(caseItem.storyboard[next]);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-[#dcd2be] bg-white px-4 py-2 text-xs font-bold text-[#0e2444] disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" /> Previous Panel
            </button>
            <span className="text-xs font-bold text-[#5a6578]">
              Panel {guidedIndex + 1} of {caseItem.storyboard.length}
            </span>
            {guidedIndex < caseItem.storyboard.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  const next = Math.min(caseItem.storyboard.length - 1, guidedIndex + 1);
                  setGuidedIndex(next);
                  handleSelectPanel(caseItem.storyboard[next]);
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-[#0e2444] px-4 py-2 text-xs font-bold text-white"
              >
                Next Panel <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onContinue}
                className="rounded-xl bg-[#177f7f] px-5 py-2 text-xs font-bold text-white"
              >
                Continue to Arguments →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
