"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { DIAGNOSTIC_QUESTIONS } from "@/app/data/doctrine";
import { applyLocalizedCase } from "@/app/data/cases/translations";
import { LANGUAGE_OPTIONS, UI_COPY } from "@/app/lib/i18n";
import type {
  CameraPreset,
  LandmarkCase,
  LearningMode,
  LearningStage,
  SupportedLanguage,
} from "@/app/types/case";
import { useStudentStore } from "@/app/hooks/useStudentStore";
import { useNarration } from "@/app/hooks/useNarration";
import { useHearingStore } from "@/app/store/useHearingStore";
import { HEARING_STATE_SPECS } from "@/data/courtroom/hearingStates";
import { TopHud } from "./TopHud";
import { SourceStatusBadge } from "./ui/UnverifiedBadge";
import { CourtroomViewport } from "./courtroom/CourtroomViewport";
import { HearingSessionBar } from "./hearing/HearingSessionBar";
import { FactsExhibitsStage } from "./stages/FactsExhibitsStage";
import { StoryboardStage } from "./stages/StoryboardStage";
import { ArgumentsStage } from "./stages/ArgumentsStage";
import { RolePlayStage } from "./stages/RolePlayStage";
import { QuizResultsStage } from "./stages/QuizResultsStage";
import { DossierModal } from "./modals/DossierModal";
import { ProfileAuthModal } from "./modals/ProfileAuthModal";
import { ChambersReviewModal } from "./modals/ChambersReviewModal";
import { GlossaryModal } from "./modals/GlossaryModal";
import { DiagnosticTestModal } from "./modals/DiagnosticTestModal";
import { DoctrineMap } from "./DoctrineMap";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Gavel,
  GitBranch,
  HelpCircle,
  Lock,
  Scale,
  ScrollText,
  Shield,
  Sparkles,
  X,
} from "lucide-react";

const STAGES: { id: LearningStage; label: string; step: number }[] = [
  { id: "facts", label: "1. Facts & Exhibits", step: 1 },
  { id: "storyboard", label: "2. Storyboard", step: 2 },
  { id: "arguments", label: "3. Predict & Brief", step: 3 },
  { id: "roleplay", label: "4. Argue & Ruling", step: 4 },
  { id: "quiz", label: "5. Transfer & Mastery", step: 5 },
];

export function CaseExperienceClient({ caseItem }: { caseItem: LandmarkCase }) {
  const store = useStudentStore();
  const narration = useNarration();
  const [stage, setStage] = useState<LearningStage>("facts");
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("podium");
  const [plainEnglish, setPlainEnglish] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [doctrineOpen, setDoctrineOpen] = useState(false);
  const [diagnosticKind, setDiagnosticKind] = useState<"pre" | "post" | null>(null);

  const initHearingCase = useHearingStore((s) => s.initHearingCase);
  const setHearingMode = useHearingStore((s) => s.setLearningMode);
  const setHearingActiveRole = useHearingStore((s) => s.setActiveRole);
  const resetProceeding = useHearingStore((s) => s.resetProceeding);
  const hearingState = useHearingStore((s) => s.hearingState);
  const activeShotId = useHearingStore((s) => s.activeShotId);
  const autoMode = useHearingStore((s) => s.autoMode);
  const freeLook = useHearingStore((s) => s.freeLook);
  const reducedMotion = useHearingStore((s) => s.reducedMotion);
  const selectShot = useHearingStore((s) => s.selectShot);
  const selectPresetAsShot = useHearingStore((s) => s.selectPresetAsShot);
  const setFreeLook = useHearingStore((s) => s.setFreeLook);
  const setReducedMotion = useHearingStore((s) => s.setReducedMotion);
  const tickTimer = useHearingStore((s) => s.tickTimer);
  const checkAutoResume = useHearingStore((s) => s.checkAutoResume);

  useEffect(() => {
    initHearingCase(caseItem.slug, "podium_pov");
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setReducedMotion(true);
    }
  }, [caseItem.slug, initHearingCase, setReducedMotion]);

  useEffect(() => {
    setHearingMode(store.profile.preferredMode);
  }, [store.profile.preferredMode, setHearingMode]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (stage === "roleplay") {
        tickTimer(1);
      }
      checkAutoResume();
    }, 1000);
    return () => window.clearInterval(id);
  }, [stage, tickTimer, checkAutoResume]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFreeLook(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setFreeLook]);

  const progress = store.getCaseProgress(caseItem.slug);
  const lang: SupportedLanguage = store.profile.preferredLanguage || "en";
  const uiCopy = UI_COPY[lang];
  const localizedCase = useMemo(
    () => applyLocalizedCase(caseItem, lang),
    [caseItem, lang]
  );
  const resolvedRole = progress.prediction?.roleAtPredict || progress.selectedRole || "petitioner";
  const hasEarnedSeal =
    store.profile.badges.length > 0 ||
    Object.values(store.profile.completedCases).some((c) => Boolean(c?.masteryAchieved));
  const clerkCoachOpen =
    store.profile.clerkCoachEnabled !== undefined
      ? store.profile.clerkCoachEnabled
      : !hasEarnedSeal;

  useEffect(() => {
    setHearingActiveRole(resolvedRole);
  }, [resolvedRole, setHearingActiveRole]);

  const handlePresetFocus = (nextPreset: CameraPreset) => {
    setCameraPreset(nextPreset);
    selectPresetAsShot(nextPreset, true);
  };

  const switchStage = (next: LearningStage) => {
    narration.stop();
    setStage(next);
    store.trackStageVisit(caseItem.slug, next);
    if (next === "facts") handlePresetFocus("constitution");
    else if (next === "storyboard") handlePresetFocus("hall");
    else if (next === "arguments") handlePresetFocus("petitioner");
    else if (next === "roleplay") handlePresetFocus("podium");
    else if (next === "quiz") handlePresetFocus("bench");
  };

  const handleModeChange = (mode: LearningMode) => {
    store.setPreferredMode(mode);
    setHearingMode(mode);
    if (mode === "moot") setPlainEnglish(false);
  };

  const longSpeechActive = Boolean(HEARING_STATE_SPECS[hearingState].longSpeech);

  return (
    <div className="min-h-screen bg-[#12100E] text-[#EFEAE0]">
      <a className="skip-link" href="#case-workspace">
        Skip to case workspace
      </a>

      <TopHud
        profile={store.profile}
        onOpenDossier={() => setDossierOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenReview={() => setReviewOpen(true)}
        onToggleOffline={store.toggleOfflineMode}
      />

      {store.toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-[3px] border border-[rgba(194,162,109,0.5)] bg-[#1B1815] px-4 py-2 text-xs font-medium text-[#EFEAE0] shadow-2xl"
        >
          {store.toast}
        </div>
      )}

      <main id="case-workspace" className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-10">
        {/* Case Subheader + Learn/Moot Mode Toggle */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-5">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono-citation text-[10px] text-[#C2A26D] transition hover:text-[#EFEAE0]"
            >
              <ArrowLeft className="h-3 w-3" /> {uiCopy.backToCourtroom}
            </Link>
            <h1 className="font-serif-display text-2xl font-normal tracking-[-0.02em] text-[#EFEAE0] sm:text-4xl">
              {localizedCase.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2 font-mono-citation text-[#9A9286]">
              <span>
                {caseItem.citation} · {caseItem.benchSize} · {caseItem.articles}
              </span>
              {caseItem.proceeding.todoVerify.length > 0 && (
                <SourceStatusBadge
                  status={caseItem.proceeding.benchComposition.verificationStatus}
                  customLabel="Bench & Docket Unverified"
                  title={caseItem.proceeding.todoVerify.join(" | ")}
                />
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Case Language"
                className="inline-flex rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-0.5"
              >
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = lang === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => store.setPreferredLanguage(opt.id)}
                      className={`rounded-[2px] px-2.5 py-1 text-[11px] font-medium transition ${
                        active
                          ? "bg-[#C2A26D] text-[#12100E]"
                          : "text-[#9A9286] hover:text-[#EFEAE0]"
                      }`}
                    >
                      {opt.nativeLabel}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setDoctrineOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(194,162,109,0.45)] bg-[#1B1815] px-3 py-1 font-mono-citation text-[10px] text-[#C2A26D] transition hover:border-[#C2A26D] hover:bg-[#C2A26D] hover:text-[#12100E]"
              >
                <GitBranch className="h-3 w-3" /> {uiCopy.caseDoctrineMap}
              </button>

              {/* Step 7: Learn vs Moot Mode Toggle */}
              <div
                role="group"
                aria-label="Study Mode"
                className="inline-flex rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => handleModeChange("learn")}
                  className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1 font-mono-citation text-[10px] transition ${
                    store.profile.preferredMode === "learn"
                      ? "bg-[#EFEAE0] text-[#12100E]"
                      : "text-[#9A9286] hover:text-[#EFEAE0]"
                  }`}
                >
                  <Sparkles className="h-3 w-3" /> {uiCopy.learnMode}
                </button>
                <button
                  type="button"
                  onClick={() => handleModeChange("moot")}
                  className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1 font-mono-citation text-[10px] transition ${
                    store.profile.preferredMode === "moot"
                      ? "bg-[#C2A26D] text-[#12100E]"
                      : "text-[#9A9286] hover:text-[#EFEAE0]"
                  }`}
                >
                  <Shield className="h-3 w-3" /> {uiCopy.mootMode}
                </button>
              </div>
            </div>

            {/* 5-Stage Stepper Tabs */}
            <nav
              aria-label="Learning stages"
              className="no-scrollbar flex max-w-full flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            >
              {STAGES.map((s) => {
                const active = stage === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => switchStage(s.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-[3px] border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-[#EFEAE0] bg-[#EFEAE0] text-[#12100E]"
                        : "border-[rgba(239,234,224,0.16)] bg-[#1B1815] text-[#9A9286] hover:border-[rgba(239,234,224,0.3)] hover:text-[#EFEAE0]"
                    }`}
                  >
                    {s.id === "facts" && <BookOpen className="h-3.5 w-3.5" />}
                    {s.id === "storyboard" && <ScrollText className="h-3.5 w-3.5" />}
                    {s.id === "arguments" && <Scale className="h-3.5 w-3.5" />}
                    {s.id === "roleplay" && <Gavel className="h-3.5 w-3.5" />}
                    {s.id === "quiz" && <HelpCircle className="h-3.5 w-3.5" />}
                    <span>{uiCopy.stageLabels[s.id]}</span>
                    {s.id === "quiz" && !progress.judgmentRevealed && (
                      <Lock className="h-3 w-3 text-[#9A9286]" />
                    )}
                    {s.id === "quiz" && progress.assessmentCompleted && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#C2A26D]" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Interactive 3D Supreme Court Chamber Viewport */}
        <div className="overflow-hidden rounded-[4px] border border-[rgba(239,234,224,0.14)]">
          <CourtroomViewport
            preset={cameraPreset}
            onChangePreset={setCameraPreset}
            shotId={activeShotId}
            onSelectShot={(sId) => selectShot(sId, true)}
            freeLook={freeLook}
            onToggleFreeLook={() => setFreeLook(!freeLook)}
            autoMode={autoMode}
            reducedMotion={reducedMotion}
            longSpeechActive={longSpeechActive}
            speakerHoldMs={500}
            caseTitle={caseItem.name}
            citation={caseItem.citation}
          />
        </div>

        {/* Directed Proceeding Controller (Synced with Stages A -> G) */}
        <HearingSessionBar
          language={lang}
          hasEarnedSeal={hasEarnedSeal}
          clerkCoachOpen={clerkCoachOpen}
          onToggleClerkCoach={() => store.toggleClerkCoach(!clerkCoachOpen)}
          onInterruptionDecision={(yielded) =>
            store.recordInterruptionChoice(caseItem.slug, yielded)
          }
          onResetProceeding={() => store.recordInterruptionChoice(caseItem.slug, true)}
        />

        {/* Active Learning Stage Sheet */}
        <section className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-5 text-[#EFEAE0] sm:p-8">
          {stage === "facts" && (
            <FactsExhibitsStage
              caseItem={localizedCase}
              language={lang}
              mode={store.profile.preferredMode}
              plainEnglish={plainEnglish}
              judgmentRevealed={progress.judgmentRevealed}
              onTogglePlainEnglish={() => setPlainEnglish((v) => !v)}
              onOpenGlossary={() => setGlossaryOpen(true)}
              preTestCompleted={Boolean(store.profile.analytics.preTest)}
              onOpenPreTest={() => setDiagnosticKind("pre")}
              discoveredFacts={progress.discoveredFacts}
              collectedExhibits={progress.collectedExhibits}
              onDiscoverFact={(idx) => store.discoverFact(caseItem.slug, idx)}
              onToggleExhibit={(id) => store.toggleExhibit(caseItem.slug, id)}
              onContinue={() => switchStage("storyboard")}
            />
          )}

          {stage === "storyboard" && (
            <StoryboardStage
              caseItem={localizedCase}
              language={lang}
              judgmentRevealed={progress.judgmentRevealed}
              visitedScenes={progress.visitedScenes}
              onVisitScene={(num) => store.markSceneVisited(caseItem.slug, num)}
              onFocusCamera={handlePresetFocus}
              narration={narration}
              onContinue={() => switchStage("arguments")}
            />
          )}

          {stage === "arguments" && (
            <ArgumentsStage
              caseItem={localizedCase}
              language={lang}
              mode={store.profile.preferredMode}
              plainEnglish={plainEnglish}
              selectedRole={progress.selectedRole}
              theoryChoices={progress.theoryChoices}
              prediction={progress.prediction}
              judgmentRevealed={progress.judgmentRevealed}
              onSelectRole={(role) => store.selectRole(caseItem.slug, role)}
              onSetTheoryChoice={(dId, oId) => store.setTheoryChoice(caseItem.slug, dId, oId)}
              onSubmitPrediction={(choiceId, confidence, isCorrect, reason, roleAtPredict) =>
                store.submitPrediction(
                  caseItem.slug,
                  choiceId,
                  confidence,
                  isCorrect,
                  reason,
                  roleAtPredict
                )
              }
              onFocusCamera={handlePresetFocus}
              onContinue={() => switchStage("roleplay")}
            />
          )}

          {stage === "roleplay" && (
            <RolePlayStage
              caseItem={localizedCase}
              mode={store.profile.preferredMode}
              plainEnglish={plainEnglish}
              prediction={progress.prediction}
              judgmentRevealed={progress.judgmentRevealed}
              benchReactionScore={progress.benchReactionScore}
              selectedRole={progress.selectedRole}
              roleAnswerIndex={progress.roleAnswerIndex}
              authorityPicks={progress.authorityPicks}
              writtenArgument={progress.writtenArgument}
              rubricGrade={progress.rubricGrade}
              decorumResult={progress.decorumResult}
              framedIssues={progress.framedIssues}
              compiledAuthorityIds={progress.compiledAuthorityIds}
              interruptionYielded={progress.interruptionYielded}
              oralSubmissions={progress.oralSubmissions}
              judgeOpinionDraft={progress.judgeOpinionDraft}
              judgeVote={progress.judgeVote}
              benchConferred={progress.benchConferred}
              postRevealReflection={progress.postRevealReflection}
              onAnswerRole={(optIdx, ok) => store.answerRoleQuestion(caseItem.slug, optIdx, ok)}
              onPickAuthority={(chId, cardId, ok) =>
                store.recordAuthorityPick(caseItem.slug, chId, cardId, ok)
              }
              onWriteArgument={(txt) => store.setWrittenArgument(caseItem.slug, txt)}
              onSaveRubricGrade={(res) => store.saveRubricGrade(caseItem.slug, res)}
              onSaveFramedIssues={(issues) => store.saveFramedIssues(caseItem.slug, issues)}
              onSaveCompiledAuthorities={(ids) => store.saveCompiledAuthorities(caseItem.slug, ids)}
              onSaveOralTurnSubmission={(pId, txt) =>
                store.saveOralTurnSubmission(caseItem.slug, pId, txt)
              }
              onSaveDecorumResult={(res) => store.saveDecorumResult(caseItem.slug, res)}
              onSaveJudgeVoteAndDraft={(vote, draft) =>
                store.saveJudgeVoteAndDraft(caseItem.slug, vote, draft)
              }
              onSavePostRevealReflection={(txt) =>
                store.savePostRevealReflection(caseItem.slug, txt)
              }
              onAttemptReveal={() => store.attemptJudgmentReveal(caseItem.slug)}
              onFocusCamera={handlePresetFocus}
              onBackToPredict={() => switchStage("arguments")}
              onOpenDoctrineMap={() => setDoctrineOpen(true)}
              onContinue={() => switchStage("quiz")}
            />
          )}

          {stage === "quiz" && (
            <QuizResultsStage
              caseItem={caseItem}
              mode={store.profile.preferredMode}
              judgmentRevealed={progress.judgmentRevealed}
              onReturnToProceeding={() =>
                switchStage(progress.prediction ? "roleplay" : "arguments")
              }
              assessmentQuestionIds={progress.assessmentQuestionIds}
              assessmentAnswers={progress.assessmentAnswers}
              assessmentCompleted={progress.assessmentCompleted}
              writtenArgument={progress.writtenArgument}
              rubricGrade={progress.rubricGrade}
              postTestDone={Boolean(store.profile.analytics.postTest)}
              unlockedPostCount={
                DIAGNOSTIC_QUESTIONS.filter((q) =>
                  Boolean(store.profile.completedCases[q.coveredCaseSlug])
                ).length
              }
              totalPostCount={DIAGNOSTIC_QUESTIONS.length}
              onInitAssessment={(ids) => store.initCaseAssessment(caseItem.slug, ids)}
              onAnswerQuestion={(qId, rec) =>
                store.answerAssessmentQuestion(caseItem.slug, qId, rec)
              }
              onCompleteAssessment={() => store.completeAssessment(caseItem.slug)}
              onOpenChambersReview={() => setReviewOpen(true)}
              onOpenPostTest={() => setDiagnosticKind("post")}
              onReplayCase={() => {
                store.resetCaseProgress(caseItem.slug);
                resetProceeding();
                initHearingCase(caseItem.slug, "podium_pov");
                switchStage("facts");
              }}
            />
          )}

          <p className="mt-8 border-t border-[rgba(239,234,224,0.14)] pt-4 text-xs text-[#9A9286]">
            JurisVerse Educational Simulation • Dramatised for learning; read the full judgment (official Supreme Court Reports) for authoritative legal citation.
          </p>
        </section>
      </main>

      <DossierModal
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
        profile={store.profile}
        onOpenReview={() => setReviewOpen(true)}
        onOpenDiagnostic={(k) => setDiagnosticKind(k)}
        onOpenSwitchProfile={() => setAuthOpen(true)}
        onClearGuestProgress={store.clearGuestProgress}
        onImportProfile={store.importProfileProgress}
      />

      <ProfileAuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        profile={store.profile}
        allProfiles={store.allProfiles}
        onSwitchProfile={store.switchProfileById}
        onSignInDemo={store.signInDemo}
        onCreateProfile={store.createLocalProfile}
        onSwitchGuest={store.switchToGuest}
      />

      <ChambersReviewModal
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
        reviewQueue={store.profile.reviewQueue}
        completedCases={store.profile.completedCases}
        reviewStreak={store.profile.reviewStreak}
        onRecordReview={store.recordReviewAnswer}
      />

      <GlossaryModal
        open={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
      />

      {doctrineOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12100E]/85 p-4 backdrop-blur-md"
          onMouseDown={() => setDoctrineOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Case Doctrine Map"
            onMouseDown={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[4px]"
          >
            <button
              type="button"
              onClick={() => setDoctrineOpen(false)}
              aria-label="Close Doctrine Map"
              className="absolute right-4 top-4 z-10 rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-1.5 text-[#9A9286] hover:text-[#EFEAE0]"
            >
              <X className="h-4 w-4" />
            </button>
            <DoctrineMap
              masteredConcepts={store.profile.masteredConcepts}
              completedCases={store.profile.completedCases}
              unsealedSlugs={progress.judgmentRevealed ? [caseItem.slug] : []}
              initialScope={caseItem.slug}
              lockScope
              sealRulingDetails={!progress.judgmentRevealed}
            />
          </div>
        </div>
      )}

      {diagnosticKind && (
        <DiagnosticTestModal
          open
          kind={diagnosticKind}
          onClose={() => setDiagnosticKind(null)}
          existingPre={store.profile.analytics.preTest}
          completedCases={store.profile.completedCases}
          onSubmit={store.submitDiagnosticTest}
        />
      )}
    </div>
  );
}
