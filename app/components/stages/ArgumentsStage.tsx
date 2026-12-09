"use client";

import { useState } from "react";
import { SourceStatusBadge, UnverifiedBadge } from "@/app/components/ui/UnverifiedBadge";
import { UI_COPY } from "@/app/lib/i18n";
import type {
  CameraPreset,
  ConfidenceLevel,
  LandmarkCase,
  LearningMode,
  PredictionRecord,
  RoleType,
  SupportedLanguage,
} from "@/app/types/case";
import { AlertTriangle, CheckCircle2, Compass, Gavel, Info, Lock, Scale } from "lucide-react";

const DOCTRINE_KEYWORDS = [
  "article",
  "art.",
  "section",
  "sec.",
  "crpc",
  "bnss",
  "passports act",
  "cedaw",
  "posh",
  "constitution",
  "natural justice",
  "audi alteram",
  "golden triangle",
  "due process",
  "fair",
  "reasonable",
  "arbitrary",
  "basic structure",
  "judicial review",
  "amend",
  "public duty",
  "nuisance",
  "dignity",
  "legislative vacuum",
  "equality",
  "liberty",
  "gopalan",
  "golaknath",
  "satwant",
  "preamble",
  "exhibit",
  "precedent",
  "writ",
];

function hasLegalAnchor(text: string, caseItem: LandmarkCase): boolean {
  const lower = text.toLowerCase();
  if (/\b(?:art(?:icle)?|sec(?:tion)?)\.?\s*\d+/i.test(lower)) return true;
  if (DOCTRINE_KEYWORDS.some((kw) => lower.includes(kw))) return true;
  const exhibitTokens = caseItem.exhibits
    .filter((ex) => !ex.postPronouncementOnly)
    .flatMap((ex) => ex.title.toLowerCase().split(/\W+/))
    .filter((w) => w.length >= 5);
  return exhibitTokens.some((tok) => lower.includes(tok));
}

interface ArgumentsStageProps {
  caseItem: LandmarkCase;
  language?: SupportedLanguage;
  mode: LearningMode;
  plainEnglish: boolean;
  selectedRole: RoleType | null;
  theoryChoices: Record<string, string>;
  prediction: PredictionRecord | null;
  judgmentRevealed: boolean;
  onSelectRole: (role: RoleType) => void;
  onSetTheoryChoice: (decisionId: string, optionId: string) => void;
  onSubmitPrediction: (
    choiceId: string,
    confidence: ConfidenceLevel,
    isCorrect: boolean,
    reason: string,
    roleAtPredict: RoleType
  ) => void;
  onFocusCamera: (preset: CameraPreset) => void;
  onContinue: () => void;
}

export function ArgumentsStage({
  caseItem,
  language = "en",
  mode,
  plainEnglish,
  selectedRole,
  theoryChoices,
  prediction,
  judgmentRevealed,
  onSelectRole,
  onSetTheoryChoice,
  onSubmitPrediction,
  onFocusCamera,
  onContinue,
}: ArgumentsStageProps) {
  const [activeSide, setActiveSide] = useState<"petitioner" | "state">("petitioner");
  const [roleDraft, setRoleDraft] = useState<RoleType>(
    prediction?.roleAtPredict || selectedRole || "petitioner"
  );
  const [selectedChoiceId, setSelectedChoiceId] = useState<string>(
    prediction?.choiceId || ""
  );
  const [confidence, setConfidence] = useState<ConfidenceLevel>(
    prediction?.confidence || "sure"
  );
  const [reason, setReason] = useState<string>(prediction?.reason || "");
  const [showDocketNote, setShowDocketNote] = useState(true);

  const showPlain = mode === "learn" && plainEnglish;
  const effectiveRole: RoleType = prediction?.roleAtPredict || selectedRole || roleDraft;
  const isJudge = effectiveRole === "judge";
  const reasonTrimmed = reason.trim();
  const reasonValid = reasonTrimmed.length >= 25;
  const reasonHasAnchor = hasLegalAnchor(reasonTrimmed, caseItem);

  const switchSide = (side: "petitioner" | "state") => {
    setActiveSide(side);
    onFocusCamera(side);
  };

  const handleChoosePredictRole = (role: RoleType) => {
    if (prediction) return;
    setRoleDraft(role);
    onSelectRole(role);
    onFocusCamera(role === "judge" ? "bench" : role);
  };

  const handleLockPrediction = () => {
    const opt = caseItem.predictionOptions.find((o) => o.id === selectedChoiceId);
    if (!opt || !reasonValid) return;
    onSubmitPrediction(opt.id, confidence, opt.isCorrect, reasonTrimmed, effectiveRole);
  };

  const chosenPredictionOpt = caseItem.predictionOptions.find(
    (o) => o.id === prediction?.choiceId
  );

  const uiCopy = UI_COPY[language];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-5">
        <div>
          <span className="font-mono-citation text-[#C2A26D]">
            {uiCopy.argumentsEyebrow}
          </span>
          <h2 className="font-serif-display mt-1 text-2xl font-normal tracking-[-0.02em] text-[#EFEAE0] sm:text-3xl">
            {uiCopy.argumentsHeading}
          </h2>
        </div>

        <div className="inline-flex rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-1">
          <button
            type="button"
            onClick={() => switchSide("petitioner")}
            className={`rounded-[2px] px-3.5 py-1.5 text-xs font-medium transition ${
              activeSide === "petitioner"
                ? "bg-[#EFEAE0] text-[#12100E]"
                : "text-[#9A9286] hover:text-[#EFEAE0]"
            }`}
          >
            {uiCopy.petitionersBench}
          </button>
          <button
            type="button"
            onClick={() => switchSide("state")}
            className={`rounded-[2px] px-3.5 py-1.5 text-xs font-medium transition ${
              activeSide === "state"
                ? "bg-[#C2A26D] text-[#12100E]"
                : "text-[#9A9286] hover:text-[#EFEAE0]"
            }`}
          >
            {uiCopy.statesBench}
          </button>
        </div>
      </div>

      {/* Petitioner & State Submissions + Key Questions */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
          <article
            onClick={() => switchSide("petitioner")}
            className={`cursor-pointer overflow-hidden rounded-[4px] border bg-[#12100E] transition ${
              activeSide === "petitioner"
                ? "border-[#EFEAE0]/60"
                : "border-[rgba(239,234,224,0.14)] opacity-80 hover:opacity-100"
            }`}
          >
            <div className="border-b border-[rgba(239,234,224,0.14)] bg-[#1B1815] px-4 py-3 font-serif-display text-lg font-normal text-[#EFEAE0]">
              {caseItem.arguments.petitionerTitle}
            </div>
            <ul className="space-y-3 p-4 text-sm leading-relaxed text-[#EFEAE0]/90">
              {(showPlain && language === "en"
                ? caseItem.arguments.petitionerPlainPoints
                : caseItem.arguments.petitionerPoints
              ).map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#EFEAE0]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>

          <article
            onClick={() => switchSide("state")}
            className={`cursor-pointer overflow-hidden rounded-[4px] border bg-[#12100E] transition ${
              activeSide === "state"
                ? "border-[#C2A26D]/70"
                : "border-[rgba(239,234,224,0.14)] opacity-80 hover:opacity-100"
            }`}
          >
            <div className="border-b border-[rgba(239,234,224,0.14)] bg-[#1B1815] px-4 py-3 font-serif-display text-lg font-normal text-[#C2A26D]">
              {caseItem.arguments.stateTitle}
            </div>
            <ul className="space-y-3 p-4 text-sm leading-relaxed text-[#EFEAE0]/90">
              {(showPlain && language === "en"
                ? caseItem.arguments.statePlainPoints
                : caseItem.arguments.statePoints
              ).map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C2A26D]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <aside className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-4 sm:p-5 lg:col-span-4">
          <div className="inline-flex items-center gap-1.5 font-mono-citation text-[#C2A26D]">
            <Scale className="h-3.5 w-3.5" />
            Key Constitutional Questions
          </div>
          <ul className="mt-3.5 space-y-2.5 text-sm font-normal leading-relaxed text-[#EFEAE0]/90">
            {caseItem.arguments.keyQuestions.map((q, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1 text-[10px] text-[#C2A26D]">▸</span>
                <span>{q}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-[rgba(239,234,224,0.14)] pt-4">
            <div className="font-mono-citation text-[#C2A26D]">
              Frame Your Legal Theory
            </div>
            <div className="mt-3 space-y-3">
              {caseItem.decisions.map((decision, idx) => (
                <label key={decision.id} className="block text-xs font-medium text-[#EFEAE0]">
                  <span>
                    {idx + 1}. {decision.prompt}
                  </span>
                  <select
                    value={theoryChoices[decision.id] || ""}
                    onChange={(e) => onSetTheoryChoice(decision.id, e.target.value)}
                    className="mt-1.5 w-full rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#1B1815] px-2.5 py-2 text-xs text-[#EFEAE0] outline-none focus:border-[#C2A26D]"
                  >
                    <option value="">Choose a position...</option>
                    {decision.options.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Step 1: ROLE-AWARE PREDICT BEFORE HEARING */}
      <div className="rounded-[4px] border border-[rgba(194,162,109,0.5)] bg-[#12100E] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono-citation text-[#C2A26D]">
            {isJudge ? <Gavel className="h-4 w-4" /> : <Compass className="h-4 w-4" />}
            {isJudge
              ? "Bench Preparation · Tentative Judicial View Before Hearing"
              : "Counsel Preparation · Pre-Hearing Case Theory"}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowDocketNote((v) => !v)}
              className="inline-flex items-center gap-1 font-mono-citation text-[10px] text-[#9A9286] transition hover:text-[#C2A26D]"
            >
              <Info className="h-3 w-3" /> {caseItem.proceeding.benchComposition.label}
            </button>
            {!judgmentRevealed && (
              <span className="inline-flex items-center gap-1 font-mono-citation text-[10px] text-[#9A9286]">
                <Lock className="h-3 w-3" /> Ruling sealed until Pronouncement
              </span>
            )}
          </div>
        </div>

        {showDocketNote && (
          <div className="mt-3 space-y-2 rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-3.5 text-xs text-[#9A9286]">
            <div className="flex flex-wrap items-center gap-2 font-medium text-[#EFEAE0]">
              <span>{caseItem.proceeding.docketReference}</span>
              {caseItem.proceeding.docketReference.includes("TODO-verify") && (
                <UnverifiedBadge />
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span>{caseItem.proceeding.benchComposition.constitutionalProvision}</span>
              <SourceStatusBadge status={caseItem.proceeding.benchComposition.verificationStatus} />
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="text-[#9A9286]">
                Proceeding Record Status:
              </span>
              <SourceStatusBadge
                status={
                  caseItem.proceeding.recordStatus === "stub"
                    ? "TODO-verify"
                    : "widely-reported-citation-pending"
                }
                customLabel={
                  caseItem.proceeding.recordStatus === "stub"
                    ? "Procedural Stub · TODO-verify"
                    : "Summary Record · Pinpoint Citations Pending"
                }
              />
            </div>
            {caseItem.proceeding.appearances.length > 0 && (
              <div className="space-y-2 border-t border-[rgba(239,234,224,0.1)] pt-2">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {caseItem.proceeding.appearances.map((appRec, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#EFEAE0]">
                        <span>{appRec.partyLabel}</span>
                        <SourceStatusBadge status={appRec.verificationStatus} />
                      </div>
                      <p className="text-[11px] text-[#9A9286]">{appRec.counselSummary}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="font-medium text-[#EFEAE0]">Interveners / Amicus Curiae:</span>
                  {caseItem.proceeding.hasInterveners ? (
                    <>
                      <SourceStatusBadge
                        status={caseItem.proceeding.intervenersStatus || "TODO-verify"}
                      />
                      <span className="text-[#9A9286]">
                        {caseItem.proceeding.intervenerSummary || "Intervener submissions noted."}
                      </span>
                    </>
                  ) : (
                    <>
                      <SourceStatusBadge
                        status={caseItem.proceeding.intervenersStatus || "TODO-verify"}
                        customLabel="Unverified · Interveners"
                      />
                      <span className="text-[#9A9286]">
                        Full cause-title intervener appearances remain unverified (do not assume none).
                      </span>
                    </>
                  )}
                </div>
              </div>
            )}
            {caseItem.proceeding.benchComposition.verifyNote && (
              <p className="text-[11px] text-[#C2A26D]/85">
                {caseItem.proceeding.benchComposition.verifyNote}
              </p>
            )}
          </div>
        )}

        {/* Role Selector for Predict Framing */}
        <div className="mt-4 rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-citation text-[10px] text-[#C2A26D]">
              Proceeding Role at Bar / Bench
            </span>
            {prediction && (
              <span className="font-mono-citation text-[10px] text-[#9A9286]">
                Locked as {effectiveRole.toUpperCase()}
              </span>
            )}
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {caseItem.roles.map((r) => {
              const selected = effectiveRole === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  disabled={Boolean(prediction)}
                  onClick={() => handleChoosePredictRole(r.id)}
                  className={`rounded-[3px] border px-3 py-2 text-left transition ${
                    selected
                      ? "border-[#C2A26D] bg-[#12100E] text-[#EFEAE0]"
                      : "border-[rgba(239,234,224,0.12)] bg-[#12100E]/60 text-[#9A9286] hover:border-[rgba(239,234,224,0.28)]"
                  } disabled:cursor-default`}
                >
                  <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                    {r.id === "judge" ? "BENCH · TENTATIVE VIEW" : "COUNSEL · CASE THEORY"}
                  </div>
                  <div className="mt-0.5 text-xs font-medium">{r.label}</div>
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#9A9286]">
            {isJudge
              ? "As a sitting Judge prior to hearing Counsel, record your tentative judicial leaning on the constitutional question—you will re-evaluate after oral arguments and author your own opinion before pronouncement."
              : "As Counsel preparing for hearing, commit to the case theory and anticipated outcome your written submissions and oral arguments must defend."}
          </p>
        </div>

        <h3 className="font-serif-display mt-4 text-xl font-normal text-[#EFEAE0] sm:text-2xl">
          {isJudge
            ? `Tentative Bench View: ${caseItem.predictionPrompt.replace(/^Before the (?:\d+-Judge )?Bench rules:\s*/i, "")}`
            : caseItem.predictionPrompt}
        </h3>

        <div className="mt-4 space-y-2.5">
          {caseItem.predictionOptions.map((opt, idx) => {
            const lockedChoice = prediction?.choiceId === opt.id;
            const picked = selectedChoiceId === opt.id;
            let cls =
              "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#EFEAE0] hover:border-[#C2A26D]/60";
            if (judgmentRevealed) {
              if (opt.isCorrect) cls = "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]";
              else if (lockedChoice) cls = "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]";
            } else if (picked || lockedChoice) {
              cls = "border-[#C2A26D] bg-[#1B1815] text-[#EFEAE0]";
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(prediction)}
                onClick={() => setSelectedChoiceId(opt.id)}
                className={`flex w-full items-start gap-3 rounded-[3px] border p-3.5 text-left text-sm transition ${cls}`}
              >
                <span className="mt-0.5 font-mono-citation text-[10px] text-[#C2A26D]">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span className="leading-relaxed">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* One-Line Reason & Confidence Selector */}
        {!prediction ? (
          <div className="mt-4 space-y-4 border-t border-[rgba(239,234,224,0.12)] pt-4">
            <label className="block">
              <span className="flex items-center justify-between font-mono-citation text-[10px] text-[#C2A26D]">
                <span>
                  {isJudge
                    ? "Required: One-line basis for your tentative view"
                    : "Required: One-line rationale for your case theory"}
                </span>
                <span className={reasonValid ? "text-[#84b891]" : "text-[#9A9286]"}>
                  {reasonTrimmed.length}/25+ chars
                </span>
              </span>
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                maxLength={260}
                placeholder={
                  isJudge
                    ? "e.g., Statutory procedure under the Act affecting Article 21 liberty still demands fair natural justice..."
                    : "e.g., Impounding liberty without reasons fails fair procedure under Articles 14, 19, and 21..."
                }
                className="mt-2 w-full rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#1B1815] px-3 py-2 text-xs text-[#EFEAE0] placeholder:text-[#9A9286]/65 outline-none focus:border-[#C2A26D]"
              />
              {reasonValid && !reasonHasAnchor && (
                <div className="mt-2 flex items-start gap-1.5 rounded-[3px] border border-[#C2A26D]/40 bg-[#C2A26D]/10 px-2.5 py-1.5 text-[11px] text-[#C2A26D]">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    Tip: Reference a constitutional Article, doctrine, or Case Exhibit to sharpen your legal basis — you can still lock your response as written.
                  </span>
                </div>
              )}
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono-citation text-[10px] text-[#9A9286]">
                  How confident are you?
                </span>
                <div className="inline-flex rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-0.5">
                  {(["sure", "unsure"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setConfidence(lvl)}
                      className={`rounded-[2px] px-3 py-1 font-mono-citation text-[10px] transition ${
                        confidence === lvl
                          ? "bg-[#C2A26D] text-[#12100E]"
                          : "text-[#9A9286] hover:text-[#EFEAE0]"
                      }`}
                    >
                      {lvl === "sure" ? "Sure" : "Unsure"}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                disabled={!selectedChoiceId || !reasonValid}
                onClick={handleLockPrediction}
                className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isJudge
                  ? "Lock Tentative View & Convene Proceeding →"
                  : "Lock Case Theory & Enter Proceedings →"}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(239,234,224,0.12)] pt-4">
            <div className="flex items-start gap-2 text-xs text-[#C2A26D]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="space-y-1">
                <div>
                  {prediction.frameKind === "judge_tentative_view"
                    ? "Tentative Bench View locked"
                    : "Pre-Hearing Case Theory locked"}{" "}
                  ({prediction.confidence.toUpperCase()}):{" "}
                  <strong className="font-medium text-[#EFEAE0]">
                    {chosenPredictionOpt?.label}
                  </strong>
                </div>
                {prediction.reason && (
                  <p className="text-[#EFEAE0]/80 italic">
                    &ldquo;{prediction.reason}&rdquo;
                  </p>
                )}
                {judgmentRevealed && chosenPredictionOpt && (
                  <span className="mt-1 block text-[#9A9286]">
                    {chosenPredictionOpt.explanation}
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onFocusCamera(isJudge ? "bench" : "podium");
                onContinue();
              }}
              className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D]"
            >
              Enter Supreme Court Proceedings →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
