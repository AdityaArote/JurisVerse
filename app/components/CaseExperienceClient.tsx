"use client";

import { useState } from "react";
import Link from "next/link";
import type { CameraPreset, LandmarkCase, LearningStage } from "@/app/types/case";
import { useStudentStore } from "@/app/hooks/useStudentStore";
import { useNarration } from "@/app/hooks/useNarration";
import { TopHud } from "./TopHud";
import { CourtroomViewport } from "./courtroom/CourtroomViewport";
import { FactsExhibitsStage } from "./stages/FactsExhibitsStage";
import { StoryboardStage } from "./stages/StoryboardStage";
import { ArgumentsStage } from "./stages/ArgumentsStage";
import { RolePlayStage } from "./stages/RolePlayStage";
import { QuizResultsStage } from "./stages/QuizResultsStage";
import { DossierModal } from "./modals/DossierModal";
import { ProfileAuthModal } from "./modals/ProfileAuthModal";
import { ArrowLeft, BookOpen, CheckCircle2, Gavel, HelpCircle, Scale, ScrollText } from "lucide-react";

const STAGES: { id: LearningStage; label: string; step: number }[] = [
  { id: "facts", label: "1. Facts & Exhibits", step: 1 },
  { id: "storyboard", label: "2. Storyboard", step: 2 },
  { id: "arguments", label: "3. Arguments & Ruling", step: 3 },
  { id: "roleplay", label: "4. Role-Play", step: 4 },
  { id: "quiz", label: "5. Quiz & Takeaway", step: 5 },
];

export function CaseExperienceClient({ caseItem }: { caseItem: LandmarkCase }) {
  const store = useStudentStore();
  const narration = useNarration();
  const [stage, setStage] = useState<LearningStage>("facts");
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("hall");
  const [dossierOpen, setDossierOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const progress = store.getCaseProgress(caseItem.slug);

  const switchStage = (next: LearningStage) => {
    narration.stop();
    setStage(next);
    if (next === "facts") setCameraPreset("constitution");
    else if (next === "storyboard") setCameraPreset("hall");
    else if (next === "arguments") setCameraPreset("petitioner");
    else if (next === "roleplay") setCameraPreset("podium");
    else if (next === "quiz") setCameraPreset("bench");
  };

  return (
    <div className="min-h-screen bg-[#12100E] text-[#EFEAE0]">
      <a className="skip-link" href="#case-workspace">
        Skip to case workspace
      </a>

      <TopHud
        profile={store.profile}
        onOpenDossier={() => setDossierOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onToggleOffline={store.toggleOfflineMode}
      />

      {/* Toast Notification */}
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
        {/* Case Subheader */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-5">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono-citation text-[10px] text-[#C2A26D] transition hover:text-[#EFEAE0]"
            >
              <ArrowLeft className="h-3 w-3" /> Return to Courtroom Index
            </Link>
            <h1 className="font-serif-display text-2xl font-normal tracking-[-0.02em] text-[#EFEAE0] sm:text-4xl">
              {caseItem.name}
            </h1>
            <p className="font-mono-citation text-[#9A9286]">
              {caseItem.citation} · {caseItem.benchSize} · {caseItem.articles}
            </p>
          </div>

          {/* 5-Stage Stepper Tabs (single scrollable strip on phones) */}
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
                  <span>{s.label}</span>
                  {s.id === "quiz" && progress.quizCompleted && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#C2A26D]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Interactive 3D Supreme Court Chamber Viewport */}
        <div className="overflow-hidden rounded-[4px] border border-[rgba(239,234,224,0.14)]">
          <CourtroomViewport
            preset={cameraPreset}
            onChangePreset={setCameraPreset}
            caseTitle={caseItem.name}
            citation={caseItem.citation}
          />
        </div>

        {/* Active Learning Stage Sheet (Archival Ivory reading surface) */}
        <section className="rounded-[4px] border border-[rgba(239,234,224,0.18)] bg-[#F6F2EA] p-5 text-[#181615] shadow-md sm:p-7">
          {stage === "facts" && (
            <FactsExhibitsStage
              caseItem={caseItem}
              discoveredFacts={progress.discoveredFacts}
              collectedExhibits={progress.collectedExhibits}
              onDiscoverFact={(idx) => store.discoverFact(caseItem.slug, idx)}
              onToggleExhibit={(id) => store.toggleExhibit(caseItem.slug, id)}
              onContinue={() => switchStage("storyboard")}
            />
          )}

          {stage === "storyboard" && (
            <StoryboardStage
              caseItem={caseItem}
              visitedScenes={progress.visitedScenes}
              onVisitScene={(num) => store.markSceneVisited(caseItem.slug, num)}
              onFocusCamera={setCameraPreset}
              narration={narration}
              onContinue={() => switchStage("arguments")}
            />
          )}

          {stage === "arguments" && (
            <ArgumentsStage
              caseItem={caseItem}
              theoryChoices={progress.theoryChoices}
              judgmentRevealed={progress.judgmentRevealed}
              onSetTheoryChoice={(dId, oId) => store.setTheoryChoice(caseItem.slug, dId, oId)}
              onRevealJudgment={() => store.revealJudgment(caseItem.slug)}
              onFocusCamera={setCameraPreset}
              onContinue={() => switchStage("roleplay")}
            />
          )}

          {stage === "roleplay" && (
            <RolePlayStage
              caseItem={caseItem}
              selectedRole={progress.selectedRole}
              roleAnswerIndex={progress.roleAnswerIndex}
              writtenArgument={progress.writtenArgument}
              onSelectRole={(role) => store.selectRole(caseItem.slug, role)}
              onAnswerRole={(optIdx, ok) => store.answerRoleQuestion(caseItem.slug, optIdx, ok)}
              onWriteArgument={(txt) => store.setWrittenArgument(caseItem.slug, txt)}
              onFocusCamera={setCameraPreset}
              onContinue={() => switchStage("quiz")}
            />
          )}

          {stage === "quiz" && (
            <QuizResultsStage
              caseItem={caseItem}
              quizAnswers={progress.quizAnswers}
              quizCompleted={progress.quizCompleted}
              writtenArgument={progress.writtenArgument}
              onAnswerQuiz={(qId, oIdx, ok) =>
                store.answerQuizQuestion(caseItem.slug, qId, oIdx, ok)
              }
              onCompleteQuiz={() => store.completeQuiz(caseItem.slug)}
              onReplayCase={() => {
                store.resetCaseProgress(caseItem.slug);
                switchStage("facts");
              }}
            />
          )}

          <p className="mt-6 border-t border-[#e5decb] pt-3 text-[11px] text-[#5a6578]">
            JurisVerse Educational Simulation • Reconstructed dialogue and storyboard scenes are for constitutional learning; refer to official Supreme Court Reports (SCR) for legal citations.
          </p>
        </section>
      </main>

      <DossierModal
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
        profile={store.profile}
        onClearGuestProgress={store.clearGuestProgress}
      />

      <ProfileAuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        profile={store.profile}
        onSignIn={store.signIn}
        onSignInDemo={store.signInDemo}
        onSignUp={store.signUp}
        onResetPassword={store.resetPassword}
        onSwitchGuest={store.switchToGuest}
      />
    </div>
  );
}

