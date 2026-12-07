"use client";

import { useState } from "react";
import {
  HEARING_STATE_SPECS,
  ORDERED_HEARING_STATES,
} from "@/data/courtroom/hearingStates";
import { SHOT_LIBRARY } from "@/data/courtroom/shots";
import { useHearingStore } from "@/app/store/useHearingStore";
import type { JudgeMood } from "@/app/types/case";
import {
  CheckCircle2,
  Clock,
  Gavel,
  Keyboard,
  Play,
  RotateCcw,
  Scale,
  Send,
  Volume2,
  XCircle,
} from "lucide-react";

function formatClock(sec: number | null): string {
  if (sec === null) return "--:--";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

const MOOD_BADGE: Record<JudgeMood, { label: string; cls: string }> = {
  persuaded: {
    label: "Bench Demeanor: Persuaded",
    cls: "border-[#5f8d6b]/60 bg-[#152019] text-[#cfe3d3]",
  },
  inclined: {
    label: "Bench Demeanor: Leaning In",
    cls: "border-[#C2A26D]/60 bg-[#12100E] text-[#C2A26D]",
  },
  attentive: {
    label: "Bench Demeanor: Attentive",
    cls: "border-[rgba(239,234,224,0.2)] bg-[#12100E] text-[#EFEAE0]",
  },
  sceptical: {
    label: "Bench Demeanor: Sceptical",
    cls: "border-[#b55a4a]/60 bg-[#221513] text-[#e6b8af]",
  },
  unpersuaded: {
    label: "Bench Demeanor: Unpersuaded (Re-Argue Required)",
    cls: "border-[#b55a4a] bg-[#221513] text-[#e6b8af]",
  },
};

interface HearingSessionBarProps {
  onPickAuthority?: (challengeId: string, cardId: string, isCorrect: boolean) => void;
  onSyncWritten?: (text: string) => void;
  onAttemptJudgmentReveal?: (persuasionScore: number) => void;
}

export function HearingSessionBar({
  onPickAuthority,
  onSyncWritten,
  onAttemptJudgmentReveal,
}: HearingSessionBarProps) {
  const [draftArgument, setDraftArgument] = useState("");

  const caseData = useHearingStore((s) => s.caseData);
  const hearingState = useHearingStore((s) => s.hearingState);
  const activeSpeaker = useHearingStore((s) => s.activeSpeaker);
  const speakerLabel = useHearingStore((s) => s.speakerLabel);
  const subtitleText = useHearingStore((s) => s.subtitleText);
  const lastSfxCue = useHearingStore((s) => s.lastSfxCue);
  const timerRemainingSec = useHearingStore((s) => s.timerRemainingSec);
  const activeShotId = useHearingStore((s) => s.activeShotId);
  const autoMode = useHearingStore((s) => s.autoMode);
  const reducedMotion = useHearingStore((s) => s.reducedMotion);
  const submissions = useHearingStore((s) => s.submissions);
  const activeQuestionIndex = useHearingStore((s) => s.activeQuestionIndex);
  const judgeMood = useHearingStore((s) => s.judgeMood);
  const persuasionScore = useHearingStore((s) => s.persuasionScore);
  const authorityPicks = useHearingStore((s) => s.authorityPicks);
  const benchFeedback = useHearingStore((s) => s.benchFeedback);
  const learningMode = useHearingStore((s) => s.learningMode);
  const dispatchEvent = useHearingStore((s) => s.dispatchEvent);
  const setReducedMotion = useHearingStore((s) => s.setReducedMotion);

  const spec = HEARING_STATE_SPECS[hearingState];
  const stateIdx = ORDERED_HEARING_STATES.indexOf(hearingState);
  const shotMeta = SHOT_LIBRARY[activeShotId];
  const moodMeta = MOOD_BADGE[judgeMood];

  const activeChallenge =
    hearingState === "BENCH_QUESTIONS" && caseData?.authorityChallenges.length
      ? caseData.authorityChallenges[
          activeQuestionIndex % caseData.authorityChallenges.length
        ]
      : null;
  const activePick = activeChallenge ? authorityPicks[activeChallenge.id] : undefined;

  const timerTone =
    timerRemainingSec !== null && timerRemainingSec <= 15
      ? "border-[#b55a4a]/70 text-[#e6b8af]"
      : timerRemainingSec !== null && timerRemainingSec <= 45
      ? "border-[#C2A26D] text-[#C2A26D]"
      : "border-[rgba(239,234,224,0.16)] text-[#EFEAE0]";

  const canTypeSubmission =
    hearingState === "OPENING_SUBMISSION" ||
    hearingState === "BENCH_QUESTIONS" ||
    hearingState === "USER_REPLY";

  const handlePickCard = (cardId: string) => {
    if (!activeChallenge) return;
    const isCorrect = cardId === activeChallenge.bestId;
    dispatchEvent({ type: "PICK_AUTHORITY_CARD", cardId });
    onPickAuthority?.(activeChallenge.id, cardId, isCorrect);
  };

  const handlePrimarySubmit = () => {
    if (hearingState === "LOBBY") {
      dispatchEvent({ type: "START_SESSION" });
      return;
    }
    if (hearingState === "APPEARANCES") {
      dispatchEvent({ type: "RECORD_APPEARANCE" });
      return;
    }
    if (hearingState === "OPENING_SUBMISSION" || hearingState === "USER_REPLY") {
      if (draftArgument.trim()) onSyncWritten?.(draftArgument.trim());
      dispatchEvent({ type: "SUBMIT_ARGUMENT", text: draftArgument });
      setDraftArgument("");
      return;
    }
    if (hearingState === "BENCH_QUESTIONS") {
      if (draftArgument.trim()) onSyncWritten?.(draftArgument.trim());
      if (activeQuestionIndex < 2) {
        dispatchEvent({ type: "NEXT_BENCH_QUESTION", text: draftArgument });
      } else {
        dispatchEvent({ type: "RESPOND_BENCH", text: draftArgument });
      }
      setDraftArgument("");
      return;
    }
    if (hearingState === "DELIBERATION") {
      dispatchEvent({ type: "DELIVER_JUDGMENT" });
      onAttemptJudgmentReveal?.(persuasionScore);
      return;
    }
    if (hearingState === "JUDGMENT") {
      if (judgeMood === "unpersuaded") {
        dispatchEvent({ type: "REVISE_ARGUMENTS" });
      } else {
        dispatchEvent({ type: "VIEW_SCORECARD" });
      }
      return;
    }
    if (hearingState === "SCORECARD") {
      dispatchEvent({ type: "RESET_HEARING" });
      return;
    }
    dispatchEvent({ type: "ADVANCE" });
  };

  const primaryLabel = (() => {
    switch (hearingState) {
      case "LOBBY":
        return "Convene Live Hearing";
      case "COURT_ASSEMBLES":
        return "Skip to Case Called";
      case "CASE_CALLED":
        return "Record Appearances";
      case "APPEARANCES":
        return "Enter Opening Submission";
      case "OPENING_SUBMISSION":
        return draftArgument.trim() ? "Submit Argument & Yield to Bench" : "Yield to Bench Questions";
      case "BENCH_QUESTIONS":
        return activeQuestionIndex < 2 ? "Next Justice Question" : "Conclude Bench Questions";
      case "OPPOSING_ARGUMENT":
        return "Rise for Rebuttal";
      case "USER_REPLY":
        return draftArgument.trim() ? "Submit Rebuttal & Rest Case" : "Rest Case for Deliberation";
      case "DELIBERATION":
        return "Pronounce Bench Ruling";
      case "JUDGMENT":
        return judgeMood === "unpersuaded" ? "Revise & Re-Argue" : "Open Hearing Scorecard";
      case "SCORECARD":
        return "Restart Directed Hearing";
    }
  })();

  return (
    <section
      aria-label="Directed Hearing Controller"
      className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4 text-[#EFEAE0] sm:p-5"
    >
      {/* Top Meta Strip: Current Phase, Director Shot, Judge Mood, Timer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(239,234,224,0.12)] pb-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono-citation text-[#C2A26D]">
            <Gavel className="h-3.5 w-3.5" />
            Phase {String(stateIdx + 1).padStart(2, "0")}/11 · {spec.label}
          </span>
          <span className="text-[#9A9286]/40" aria-hidden="true">
            |
          </span>
          <span className="font-mono-citation text-[10px] text-[#9A9286]">
            Shot: {shotMeta?.shortLabel || activeShotId}{" "}
            {autoMode ? "(Director)" : "(Manual)"}
          </span>
          <span
            className={`rounded-[2px] border px-2 py-0.5 font-mono-citation text-[9px] ${moodMeta.cls}`}
          >
            {moodMeta.label}
          </span>
          <span
            title="Audio cue"
            className="hidden items-center gap-1 rounded-[2px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] px-2 py-0.5 font-mono-citation text-[9px] text-[#9A9286] xl:inline-flex"
          >
            <Volume2 className="h-2.5 w-2.5 text-[#C2A26D]" />
            {lastSfxCue}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-[2px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] px-2 py-0.5 font-mono-citation text-[9px] text-[#9A9286]">
            {learningMode === "moot" ? "MOOT (TIMED)" : "LEARN"}
          </span>
          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            aria-pressed={reducedMotion}
            className={`rounded-[3px] border px-2.5 py-1 font-mono-citation text-[10px] transition ${
              reducedMotion
                ? "border-[#C2A26D] bg-[#12100E] text-[#C2A26D]"
                : "border-[rgba(239,234,224,0.14)] text-[#9A9286] hover:text-[#EFEAE0]"
            }`}
          >
            {reducedMotion ? "Reduced Motion" : "Motion: Full"}
          </button>

          <div
            className={`inline-flex items-center gap-1.5 rounded-[3px] border bg-[#12100E] px-2.5 py-1 font-mono-citation text-[11px] ${timerTone}`}
          >
            <Clock className="h-3 w-3" />
            <span>{formatClock(timerRemainingSec)}</span>
          </div>
        </div>
      </div>

      {/* 11-State Progress Rule */}
      <div
        aria-label="Hearing state progress"
        className="mt-3 grid grid-cols-11 gap-1"
      >
        {ORDERED_HEARING_STATES.map((st, idx) => {
          const active = idx === stateIdx;
          const passed = idx < stateIdx;
          return (
            <div
              key={st}
              title={HEARING_STATE_SPECS[st].label}
              className={`h-1 rounded-[1px] transition-colors ${
                active
                  ? "bg-[#EFEAE0]"
                  : passed
                  ? "bg-[#C2A26D]"
                  : "bg-[rgba(239,234,224,0.12)]"
              }`}
            />
          );
        })}
      </div>

      {/* Cinematic Lower-Third Captions & Speaker Identity */}
      <div
        role="status"
        aria-live="polite"
        className="mt-4 rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-citation text-[10px] text-[#C2A26D]">
            {speakerLabel} · {activeSpeaker.replaceAll("_", " ")}
          </span>
          {submissions.length > 0 && (
            <span className="font-mono-citation text-[10px] text-[#9A9286]">
              Logged Submissions: {submissions.length}
            </span>
          )}
        </div>
        <p className="font-serif-display mt-1.5 text-lg font-normal leading-snug text-[#EFEAE0] sm:text-xl">
          {subtitleText}
        </p>
      </div>

      {/* Authority Cards Hand during BENCH_QUESTIONS (Step 2) */}
      {activeChallenge && (
        <div className="mt-3 rounded-[3px] border border-[rgba(194,162,109,0.38)] bg-[#12100E] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-citation text-[10px] text-[#C2A26D]">
              <Scale className="h-3.5 w-3.5" />
              Bench Authority Prompt ({activeQuestionIndex + 1}/3) · Play Your Authority Card
            </span>
            {learningMode === "learn" && !activePick?.isCorrect && (
              <span className="text-[11px] text-[#9A9286]">
                Hint: {activeChallenge.hint}
              </span>
            )}
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {activeChallenge.hand.map((card) => {
              const isPicked = activePick?.cardId === card.id;
              const isBest = card.id === activeChallenge.bestId;
              let cls =
                "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#EFEAE0] hover:border-[#C2A26D]";
              if (activePick) {
                if (isPicked && isBest) {
                  cls = "border-[#5f8d6b]/70 bg-[#152019] text-[#cfe3d3]";
                } else if (isPicked && !isBest) {
                  cls = "border-[#b55a4a]/70 bg-[#221513] text-[#e6b8af]";
                }
              }

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handlePickCard(card.id)}
                  className={`flex flex-col justify-between rounded-[3px] border p-3 text-left transition ${cls}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-1.5">
                      <span className="text-xs font-medium leading-snug">
                        {card.title}
                      </span>
                      {isPicked && isBest && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#84b891]" />
                      )}
                      {isPicked && !isBest && (
                        <XCircle className="h-3.5 w-3.5 shrink-0 text-[#d98475]" />
                      )}
                    </div>
                    <div className="mt-1 font-mono-citation text-[9px] text-[#C2A26D]">
                      {card.citation}
                    </div>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-[#9A9286]">
                    {card.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {benchFeedback && (
            <div
              className={`mt-3 rounded-[3px] border px-3 py-2 text-xs leading-relaxed ${
                activePick?.isCorrect
                  ? "border-[#5f8d6b]/45 bg-[#152019] text-[#cfe3d3]"
                  : "border-[#b55a4a]/45 bg-[#221513] text-[#e6b8af]"
              }`}
            >
              {benchFeedback}
            </div>
          )}
        </div>
      )}

      {/* Argument / Question Reply Box */}
      {canTypeSubmission && (
        <div className="mt-3">
          <label className="sr-only" htmlFor="hearing-oral-input">
            Type oral submission or bench response
          </label>
          <textarea
            id="hearing-oral-input"
            rows={2}
            value={draftArgument}
            onChange={(e) => setDraftArgument(e.target.value)}
            placeholder="Address the Bench (saved into your Stage 4 written submission)..."
            className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-2 text-xs leading-relaxed text-[#EFEAE0] placeholder:text-[#9A9286]/65 outline-none focus:border-[#C2A26D]"
          />
        </div>
      )}

      {/* Action Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 font-mono-citation text-[10px] text-[#9A9286]">
          <Keyboard className="h-3.5 w-3.5 text-[#C2A26D]" />
          Shots bar overrides Auto Director for 8s · Esc resets Free Look
        </span>

        <div className="flex flex-wrap items-center gap-2.5">
          {hearingState !== "LOBBY" && hearingState !== "SCORECARD" && (
            <button
              type="button"
              onClick={() => {
                setDraftArgument("");
                dispatchEvent({ type: "RESET_HEARING" });
              }}
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#12100E] px-3 py-2 text-xs font-medium text-[#9A9286] transition hover:text-[#EFEAE0]"
            >
              <RotateCcw className="h-3 w-3" /> Reset Hearing
            </button>
          )}

          <button
            type="button"
            onClick={handlePrimarySubmit}
            className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#EFEAE0] px-4 py-2 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D]"
          >
            {hearingState === "LOBBY" ? (
              <Play className="h-3.5 w-3.5" />
            ) : canTypeSubmission ? (
              <Send className="h-3.5 w-3.5" />
            ) : (
              <Gavel className="h-3.5 w-3.5" />
            )}
            <span>{primaryLabel}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
