"use client";

import type { CameraPreset, LandmarkCase, RoleType } from "@/app/types/case";
import { CheckCircle2, Gavel, MessageSquareQuote, RefreshCw, XCircle } from "lucide-react";

interface RolePlayStageProps {
  caseItem: LandmarkCase;
  selectedRole: RoleType | null;
  roleAnswerIndex: number | null;
  writtenArgument: string;
  onSelectRole: (role: RoleType | null) => void;
  onAnswerRole: (optionIndex: number, isCorrect: boolean) => void;
  onWriteArgument: (text: string) => void;
  onFocusCamera: (preset: CameraPreset) => void;
  onContinue: () => void;
}

export function RolePlayStage({
  caseItem,
  selectedRole,
  roleAnswerIndex,
  writtenArgument,
  onSelectRole,
  onAnswerRole,
  onWriteArgument,
  onFocusCamera,
  onContinue,
}: RolePlayStageProps) {
  const activeRole = caseItem.roles.find((r) => r.id === selectedRole);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dcd2be] pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#a32822]">
            Stage 4 • Interactive Courtroom Role-Play
          </span>
          <h2 className="font-serif-display mt-0.5 text-2xl font-bold text-[#0e2444]">
            Take Your Seat in the Supreme Court
          </h2>
        </div>
        {activeRole && (
          <button
            type="button"
            onClick={() => {
              onSelectRole(null);
              onFocusCamera("hall");
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#dcd2be] bg-white px-3 py-1.5 text-xs font-bold text-[#0e2444] hover:bg-[#f4ede0]"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Change Role
          </button>
        )}
      </div>

      {!activeRole ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {caseItem.roles.map((role, index) => (
            <button
              key={role.id}
              type="button"
              onClick={() => {
                onSelectRole(role.id);
                onFocusCamera(role.cameraPreset);
              }}
              className="group flex flex-col justify-between rounded-2xl border-2 border-[#dcd2be] bg-white p-5 text-left transition hover:-translate-y-1 hover:border-[#c99d48] hover:shadow-xl"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0e2444] font-serif-display text-lg font-bold text-[#e7c270]">
                  {index + 1}
                </div>
                <h3 className="font-serif-display mt-4 text-xl font-bold text-[#0e2444]">
                  {role.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5a6578]">
                  {role.description}
                </p>
              </div>
              <div className="mt-5 border-t border-[#eee7d8] pt-3">
                <div className="text-xs font-bold text-[#172030]">{role.objective}</div>
                <div className="mt-2 text-xs font-extrabold text-[#a32822] group-hover:translate-x-0.5 transition">
                  {role.shortTitle} →
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Bench Oral Question */}
          <div className="space-y-4 rounded-2xl border border-[#dcd2be] bg-white p-5 shadow-sm lg:col-span-7">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0e2444] px-3 py-1 text-xs font-bold text-[#f9e3a8]">
                <Gavel className="h-3.5 w-3.5" /> Role: {activeRole.label}
              </span>
            </div>

            <div className="rounded-xl border-l-4 border-[#c99d48] bg-[#faf4e6] p-4">
              <p className="font-serif-display text-base font-bold leading-snug text-[#0e2444]">
                {activeRole.benchQuestion}
              </p>
            </div>

            <div className="space-y-2.5">
              {activeRole.options.map((opt, idx) => {
                const answered = roleAnswerIndex !== null;
                const isSelected = roleAnswerIndex === idx;
                const isCorrect = idx === activeRole.correctIndex;

                let style =
                  "border-[#dcd2be] bg-[#fcfaf4] text-[#172030] hover:border-[#0e2444]";
                if (answered) {
                  if (isCorrect) {
                    style = "border-[#1c6f46] bg-[#e7f4ec] text-[#124d30] font-bold";
                  } else if (isSelected) {
                    style = "border-[#a32822] bg-[#fbeceb] text-[#7a1c17]";
                  } else {
                    style = "border-[#e5decb] bg-white opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => onAnswerRole(idx, isCorrect)}
                    className={`flex w-full items-start gap-2.5 rounded-xl border-2 p-3.5 text-left text-sm transition ${style}`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {answered && isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-[#1c6f46]" />
                      ) : answered && isSelected ? (
                        <XCircle className="h-4 w-4 text-[#a32822]" />
                      ) : (
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#b89b68] text-[11px] font-bold">
                          {String.fromCharCode(65 + idx)}
                        </span>
                      )}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {roleAnswerIndex !== null && (
              <div
                className={`rounded-xl p-3.5 text-sm font-semibold ${
                  roleAnswerIndex === activeRole.correctIndex
                    ? "bg-[#e7f4ec] text-[#1c6f46]"
                    : "bg-[#fbeceb] text-[#a32822]"
                }`}
              >
                {roleAnswerIndex === activeRole.correctIndex
                  ? activeRole.feedbackCorrect
                  : activeRole.feedbackRetry}
              </div>
            )}
          </div>

          {/* Written Oral Submission Brief (from mocoProj) */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#dcd2be] bg-white p-5 shadow-sm lg:col-span-5">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#177f7f]">
                <MessageSquareQuote className="h-4 w-4" />
                Optional Written Submission
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5a6578]">
                {activeRole.writtenPrompt}
              </p>
              <textarea
                value={writtenArgument}
                onChange={(e) => onWriteArgument(e.target.value)}
                rows={6}
                placeholder="Draft your constitutional submission citing the Articles and principle..."
                className="mt-3 w-full rounded-xl border border-[#dcd2be] bg-[#faf7f0] p-3 text-sm leading-relaxed text-[#172030] outline-none focus:border-[#177f7f]"
              />
              <div className="mt-1 text-right text-[11px] text-[#5a6578]">
                Auto-saved locally as you type
              </div>
            </div>

            <button
              type="button"
              disabled={roleAnswerIndex === null}
              onClick={onContinue}
              className="mt-4 w-full rounded-xl bg-[#177f7f] py-2.5 text-sm font-bold text-white shadow transition hover:bg-[#126868] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {roleAnswerIndex === null
                ? "Respond to the Bench question first"
                : "Proceed to Final Knowledge Quiz →"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

