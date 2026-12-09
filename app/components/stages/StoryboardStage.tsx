"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type {
  CameraPreset,
  LandmarkCase,
  StoryPanel,
  SupportedLanguage,
} from "@/app/types/case";
import {
  BookOpenCheck,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Gavel,
  LayoutGrid,
  Lock,
  MapPin,
  Scale,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";

interface StoryboardStageProps {
  caseItem: LandmarkCase;
  language?: SupportedLanguage;
  judgmentRevealed: boolean;
  visitedScenes: number[];
  onVisitScene: (sceneNumber: number) => void;
  onFocusCamera: (preset: CameraPreset) => void;
  narration: {
    speakingId: string | null;
    supported: boolean;
    speak: (text: string, id: string, language?: SupportedLanguage) => void;
    stop: () => void;
  };
  onContinue: () => void;
}

function HeaderBadge({ panel }: { panel: StoryPanel }) {
  const tone = panel.titleTone || "gold";
  const classes =
    tone === "navy"
      ? "border-[rgba(239,234,224,0.28)] bg-[#12100E]/92 text-[#EFEAE0]"
      : tone === "crimson"
      ? "border-[rgba(181,90,74,0.55)] bg-[#1B1815]/92 text-[#e6b8af]"
      : tone === "purple"
      ? "border-[rgba(194,162,109,0.5)] bg-[#12100E]/92 text-[#C2A26D]"
      : "border-[rgba(194,162,109,0.55)] bg-[#12100E]/92 text-[#C2A26D]";

  const icon =
    panel.sceneNumber === 1 ? (
      <MapPin className="h-3 w-3 shrink-0" />
    ) : panel.panelType === "questions" ? (
      <Scale className="h-3 w-3 shrink-0" />
    ) : panel.panelType === "takeaway" ? (
      <BookOpenCheck className="h-3 w-3 shrink-0" />
    ) : (
      <Gavel className="h-3 w-3 shrink-0" />
    );

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 font-mono-citation text-[10px] backdrop-blur-sm ${classes}`}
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
        className={`flex h-full cursor-pointer flex-col justify-between rounded-[4px] border bg-[#12100E] p-4 transition hover:border-[rgba(194,162,109,0.45)] ${
          isSpeaking
            ? "border-[#C2A26D] ring-1 ring-[#C2A26D]"
            : "border-[rgba(239,234,224,0.14)]"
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
              className="rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-1.5 text-[#EFEAE0] transition hover:border-[#C2A26D]"
            >
              {isSpeaking ? (
                <VolumeX className="h-3.5 w-3.5 text-[#C2A26D]" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#EFEAE0]/90">
            {(panel.bullets || []).map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2 font-normal">
                {isHolding ? (
                  <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2A26D]" />
                ) : (
                  <span className="mt-0.5 text-[10px] text-[#C2A26D]">▸</span>
                )}
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4 border-t border-[rgba(239,234,224,0.1)] pt-2.5 font-mono-citation text-[10px] text-[#9A9286]">
          {isHolding ? "Binding Constitutional Ratio" : "Core Constitutional Inquiry"}
        </div>
      </article>
    );
  }

  if (panel.panelType === "takeaway") {
    return (
      <article
        onClick={onSelect}
        className={`flex h-full cursor-pointer flex-col justify-between rounded-[4px] border bg-[#12100E] p-4 transition hover:border-[#C2A26D]/60 ${
          isSpeaking
            ? "border-[#C2A26D] ring-1 ring-[#C2A26D]"
            : "border-[rgba(194,162,109,0.4)]"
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
              aria-label="Listen to Takeaway"
              className="rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-1.5 text-[#EFEAE0] transition hover:border-[#C2A26D]"
            >
              {isSpeaking ? (
                <VolumeX className="h-3.5 w-3.5 text-[#C2A26D]" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
          <p className="font-serif-display mt-4 text-lg font-normal leading-relaxed text-[#EFEAE0]">
            {panel.dialogue}
          </p>
        </div>
        <div className="mt-4 flex items-center gap-1.5 border-t border-[rgba(239,234,224,0.1)] pt-2.5 font-mono-citation text-[10px] text-[#C2A26D]">
          <BookOpenCheck className="h-3.5 w-3.5" />
          Constitutional Principle
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={onSelect}
      className={`comic-panel group relative flex min-h-[250px] cursor-pointer flex-col justify-between overflow-hidden rounded-[4px] transition ${
        isSpeaking ? "ring-1 ring-[#C2A26D]" : ""
      }`}
    >
      <Image
        src={panel.imageSrc}
        alt={panel.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
        className="object-cover object-center transition duration-500 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#12100E]/70 via-[#12100E]/20 to-[#12100E]/88" />

      <div className="relative z-10 flex items-start justify-between gap-2 p-2.5">
        <div>
          <HeaderBadge panel={panel} />
          {panel.location && (
            <div className="mt-1.5 inline-block rounded-[2px] border border-[rgba(239,234,224,0.16)] bg-[#12100E]/85 px-2 py-0.5 font-mono-citation text-[9px] text-[#9A9286] backdrop-blur-sm">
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
          className="rounded-[3px] border border-[rgba(239,234,224,0.22)] bg-[#12100E]/80 p-1.5 text-[#EFEAE0] backdrop-blur-sm transition hover:border-[#C2A26D] hover:text-[#C2A26D]"
        >
          {isSpeaking ? (
            <VolumeX className="h-3.5 w-3.5 text-[#C2A26D]" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      <div className="relative z-10 space-y-2 p-3">
        {panel.dialogue && panel.panelType !== "outcome" && (
          <div className="speech-bubble px-3 py-2 text-xs leading-snug">
            {panel.speaker && (
              <span className="font-mono-citation mb-0.5 block text-[9px] text-[#C2A26D]">
                {panel.speaker}
              </span>
            )}
            <span className="font-normal text-[#EFEAE0]">{panel.dialogue}</span>
          </div>
        )}

        {panel.secondaryDialogue && (
          <div className="speech-bubble speech-bubble-right ml-auto max-w-[92%] px-3 py-2 text-xs leading-snug">
            {panel.secondarySpeaker && (
              <span className="font-mono-citation mb-0.5 block text-[9px] text-[#C2A26D]">
                {panel.secondarySpeaker}
              </span>
            )}
            <span className="font-normal text-[#EFEAE0]">{panel.secondaryDialogue}</span>
          </div>
        )}

        {panel.panelType === "outcome" && (
          <div className="rounded-[3px] border border-[rgba(194,162,109,0.45)] bg-[#12100E]/92 p-3 text-xs leading-relaxed text-[#EFEAE0] backdrop-blur-sm">
            {panel.dialogue}
          </div>
        )}

        {!panel.dialogue && panel.calloutBadge && (
          <div className="inline-block rounded-[2px] border border-[rgba(194,162,109,0.5)] bg-[#12100E]/90 px-2.5 py-1 font-mono-citation text-[10px] text-[#C2A26D]">
            {panel.calloutBadge}
          </div>
        )}
      </div>
    </article>
  );
}

export function StoryboardStage({
  caseItem,
  language = "en",
  judgmentRevealed,
  visitedScenes,
  onVisitScene,
  onFocusCamera,
  narration,
  onContinue,
}: StoryboardStageProps) {
  const [viewMode, setViewMode] = useState<"grid" | "guided">("grid");
  const [activeScene, setActiveScene] = useState<1 | 2 | 3>(1);
  const [guidedIndex, setGuidedIndex] = useState(0);

  // Step 1: Never reveal Scene 3 (Judgment & Principle) before Predict + Argue!
  const visiblePanels = judgmentRevealed
    ? caseItem.storyboard
    : caseItem.storyboard.filter((p) => p.sceneNumber !== 3);

  useEffect(() => {
    if (activeScene !== 3 || judgmentRevealed) {
      onVisitScene(activeScene);
    }
  }, [activeScene, judgmentRevealed, onVisitScene]);

  const panelsInScene = visiblePanels.filter((p) => p.sceneNumber === activeScene);
  const activeGuidedPanel = visiblePanels[guidedIndex] || visiblePanels[0];

  const handleSelectPanel = (panel: StoryPanel) => {
    onFocusCamera(panel.cameraPreset);
    onVisitScene(panel.sceneNumber);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-5">
        <div>
          <span className="font-mono-citation text-[#C2A26D]">
            Stage 02 · Visual Storyboard &amp; Audio Narration
          </span>
          <h2 className="font-serif-display mt-1 text-2xl font-normal tracking-[-0.02em] text-[#EFEAE0] sm:text-3xl">
            {caseItem.shortTitle} — Case Plates
          </h2>
        </div>

        <div className="inline-flex rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-1">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-xs font-medium transition ${
              viewMode === "grid"
                ? "bg-[#EFEAE0] text-[#12100E]"
                : "text-[#9A9286] hover:text-[#EFEAE0]"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            All Plates
          </button>
          <button
            type="button"
            onClick={() => {
              setGuidedIndex(0);
              setViewMode("guided");
            }}
            className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-xs font-medium transition ${
              viewMode === "guided"
                ? "bg-[#EFEAE0] text-[#12100E]"
                : "text-[#9A9286] hover:text-[#EFEAE0]"
            }`}
          >
            <Square className="h-3.5 w-3.5" />
            Panel-by-Panel
          </button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {([1, 2, 3] as const).map((num) => {
                const visited = visitedScenes.includes(num);
                const sealed = num === 3 && !judgmentRevealed;
                const label =
                  num === 1
                    ? "Scene 01 · The Conflict"
                    : num === 2
                    ? "Scene 02 · Before the Bench"
                    : "Scene 03 · Judgment & Principle";
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      narration.stop();
                      setActiveScene(num);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-[3px] border px-3.5 py-2 text-xs font-medium transition ${
                      activeScene === num
                        ? "border-[#C2A26D] bg-[#12100E] text-[#EFEAE0]"
                        : "border-[rgba(239,234,224,0.14)] bg-[#12100E]/50 text-[#9A9286] hover:border-[rgba(239,234,224,0.28)] hover:text-[#EFEAE0]"
                    }`}
                  >
                    {sealed && <Lock className="h-3 w-3 text-[#C2A26D]" />}
                    {!sealed && visited ? "✓ " : ""}
                    {label}
                  </button>
                );
              })}
            </div>

            {narration.supported && panelsInScene.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const combined = panelsInScene.map((p) => p.narration).join(" ");
                  narration.speak(combined, `scene-${activeScene}`);
                }}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(194,162,109,0.45)] bg-[#12100E] px-3.5 py-2 text-xs font-medium text-[#C2A26D] transition hover:bg-[#C2A26D] hover:text-[#12100E]"
              >
                {narration.speakingId === `scene-${activeScene}` ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5" /> Stop Scene Narration
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" /> Narrate Scene {activeScene}
                  </>
                )}
              </button>
            )}
          </div>

          {activeScene === 3 && !judgmentRevealed ? (
            <div className="rounded-[4px] border border-[rgba(194,162,109,0.45)] bg-[#12100E] p-8 text-center">
              <Lock className="mx-auto h-8 w-8 text-[#C2A26D]" />
              <h3 className="font-serif-display mt-3 text-2xl text-[#EFEAE0]">
                Judgment Sealed Until You Predict &amp; Argue
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#9A9286]">
                To build real constitutional reasoning, Scene 3 remains sealed until you commit to a pre-ruling prediction in Stage 3 and argue before the Bench in Stage 4.
              </p>
              <button
                type="button"
                onClick={onContinue}
                className="mt-5 rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium text-[#12100E] transition hover:bg-[#C2A26D]"
              >
                Proceed to Predict &amp; Counsel Brief →
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {panelsInScene.map((panel) => (
                <PanelCard
                  key={panel.id}
                  panel={panel}
                  isSpeaking={narration.speakingId === panel.id}
                  onSelect={() => handleSelectPanel(panel)}
                  onSpeak={() => narration.speak(panel.narration, panel.id, language)}
                />
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(239,234,224,0.1)] pt-4">
            <div className="flex items-center gap-2">
              {activeScene > 1 && (
                <button
                  type="button"
                  onClick={() => setActiveScene((activeScene - 1) as 1 | 2 | 3)}
                  className="inline-flex items-center gap-1 rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#12100E] px-4 py-2 text-xs font-medium text-[#EFEAE0] transition hover:border-[#C2A26D]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Previous Scene
                </button>
              )}
              {activeScene < 2 && (
                <button
                  type="button"
                  onClick={() => setActiveScene((activeScene + 1) as 1 | 2 | 3)}
                  className="inline-flex items-center gap-1 rounded-[3px] border border-[rgba(239,234,224,0.22)] bg-[#12100E] px-4 py-2 text-xs font-medium text-[#EFEAE0] transition hover:border-[#C2A26D]"
                >
                  Next Scene <ChevronRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onContinue}
              className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D]"
            >
              Proceed to Predict &amp; Submissions →
            </button>
          </div>
        </>
      ) : (
        <div className="space-y-4">
          <div className="mx-auto max-w-2xl">
            <PanelCard
              panel={activeGuidedPanel}
              isSpeaking={narration.speakingId === activeGuidedPanel.id}
              onSelect={() => handleSelectPanel(activeGuidedPanel)}
              onSpeak={() =>
                narration.speak(
                  activeGuidedPanel.narration,
                  activeGuidedPanel.id,
                  language
                )
              }
            />
          </div>
          <div className="mx-auto max-w-2xl rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-4 text-sm leading-relaxed text-[#EFEAE0]/90">
            {activeGuidedPanel.narration}
          </div>
          <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
            <button
              type="button"
              disabled={guidedIndex === 0}
              onClick={() => {
                const next = Math.max(0, guidedIndex - 1);
                setGuidedIndex(next);
                handleSelectPanel(visiblePanels[next]);
              }}
              className="inline-flex items-center gap-1 rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#12100E] px-4 py-2 text-xs font-medium text-[#EFEAE0] disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Previous Plate
            </button>
            <span className="font-mono-citation text-[10px] text-[#9A9286]">
              Plate {guidedIndex + 1} of {visiblePanels.length}
              {!judgmentRevealed && " (Scene 3 sealed)"}
            </span>
            {guidedIndex < visiblePanels.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  const next = Math.min(visiblePanels.length - 1, guidedIndex + 1);
                  setGuidedIndex(next);
                  handleSelectPanel(visiblePanels[next]);
                }}
                className="inline-flex items-center gap-1 rounded-[3px] bg-[#EFEAE0] px-4 py-2 text-xs font-medium text-[#12100E] transition hover:bg-[#C2A26D]"
              >
                Next Plate <ChevronRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onContinue}
                className="rounded-[3px] bg-[#EFEAE0] px-5 py-2 text-xs font-medium text-[#12100E] transition hover:bg-[#C2A26D]"
              >
                Proceed to Predict &amp; Submissions →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
