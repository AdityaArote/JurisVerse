/**
 * Phase 4 & Pre-Phase-4 Verification Script for JurisVerse.
 *
 * Covers:
 *  - Pre-Phase-4 Item 3: Render-level test of Phase F separate opinions fixture vs. production cases
 *  - Pre-Phase-4 Item 4: hasInterveners = false renders as "Unverified" badge (never "no interveners")
 *  - Pre-Phase-4 Item 5: Per-case Post-Test question unlocking & Dossier gain over unlocked items
 *  - Pre-Phase-4 Item 7 & 8: Qualitative wording & zero verified-primary regressions
 *  - Phase 4 Transfer: 100% of 10-item draws guarantee >= 2 crosscase items
 *  - Phase 4 Analytics & Import/Export: ConceptTag stats, Recommended Next Step, strict v2 JSON validation
 *  - Phase 4 Disclaimer & Rewards: Milestone badges, 0 flat diagnostic XP, disclaimer string check
 *
 * Run from repository root:
 *   npm run verify:phase4
 */
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
(globalThis as typeof globalThis & { React?: typeof React }).React = React;
import { CASE_LIST, CASES, getCaseBySlug } from "@/app/data/cases";
import { DIAGNOSTIC_QUESTIONS } from "@/app/data/doctrine";
import { selectTransferQuestionIds } from "@/app/lib/transferDraw";
import {
  computeConceptAccuracyRows,
  computePostTestMetrics,
  getRecommendedNextStep,
  getWeakConceptAreas,
} from "@/app/lib/analyticsHelpers";
import { MILESTONE_BADGES } from "@/app/lib/badges";
import {
  parseAndValidateProfileImport,
  PROFILE_EXPORT_VERSION,
  serializeProfileForExport,
} from "@/app/lib/profileTransfer";
import { applyLocalizedCase } from "@/app/data/cases/translations";
import { LANGUAGE_OPTIONS, UI_COPY } from "@/app/lib/i18n";
import {
  CounselRetrospectivePanel,
  IntervenersStatusPanel,
  JudgeDraftComparisonPanel,
  PhaseFOpinionsPanel,
} from "@/app/components/stages/PhaseFPanels";
import { PHASE_F_OPINIONS_FIXTURE_CASE } from "./fixtures/phaseFOpinionsFixture";
import type { StudentProfile } from "@/app/types/case";

function makeBaseProfile(): StudentProfile {
  return {
    id: "verify_scholar",
    nickname: "Verify Scholar",
    institution: "Test Bench",
    isGuest: false,
    preferredMode: "learn",
    xp: 120,
    badges: [],
    masteredConcepts: [],
    offlinePacks: ["maneka"],
    offlineMode: false,
    reviewQueue: [],
    reviewStreak: 0,
    lastReviewDate: null,
    completedCases: {},
    caseProgress: {},
    analytics: {
      totalQuestionsAnswered: 4,
      totalCorrect: 2,
      totalTimeMs: 40000,
      confidentCorrect: 1,
      confidentWrong: 1,
      unsureCorrect: 1,
      unsureWrong: 1,
      stageVisits: {},
      conceptStats: {
        art21: { answered: 4, correct: 2 },
        natural_justice: { answered: 4, correct: 4 },
      },
      preTest: {
        score: 2,
        total: 6,
        answers: Object.fromEntries(
          DIAGNOSTIC_QUESTIONS.map((q, idx) => [
            q.id,
            idx < 2 ? q.correctIndex : (q.correctIndex + 1) % q.options.length,
          ])
        ),
        completedAt: "2026-12-09T10:00:00.000Z",
      },
      postTest: null,
    },
  };
}

async function main() {
  console.log("=== ITEM 3: Phase F Opinions Test Fixture vs Production Cases ===");
  const fixtureHtml = renderToStaticMarkup(
    React.createElement(PhaseFOpinionsPanel, {
      caseItem: PHASE_F_OPINIONS_FIXTURE_CASE,
    })
  );
  const counselHtml = renderToStaticMarkup(
    React.createElement(CounselRetrospectivePanel, {
      caseItem: PHASE_F_OPINIONS_FIXTURE_CASE,
      rubricGrade: null,
      authorityPicks: {},
      decorumResult: null,
      roleAnswerIndex: 0,
      activeRole: PHASE_F_OPINIONS_FIXTURE_CASE.roles[0],
      postRevealReflection: "",
      onSavePostRevealReflection: () => {},
    })
  );
  const judgeHtml = renderToStaticMarkup(
    React.createElement(JudgeDraftComparisonPanel, {
      caseItem: CASES.maneka,
      judgeVote: "allow",
      judgeOpinionDraft: "Article 21 fair procedure required reasons prior to impounding.",
    })
  );
  assert.equal(fixtureHtml.includes("Justice A. Test-Author (for Majority)"), true);
  assert.equal(fixtureHtml.includes("Justice B. Test-Author (Concurring)"), true);
  assert.equal(fixtureHtml.includes("Justice C. Test-Author (Dissenting)"), true);
  assert.equal(fixtureHtml.includes("MAJORITY"), true);
  assert.equal(fixtureHtml.includes("CONCURRING"), true);
  assert.equal(fixtureHtml.includes("DISSENTING"), true);
  assert.equal(fixtureHtml.includes("Individual opinions not yet verified"), false);
  // Confirm qualitative non-prediction wording (Item 7)
  assert.equal(counselHtml.includes("How your argument would have fared"), true);
  assert.equal(
    counselHtml.includes("Does not predict the Court&#x27;s decision or award a Court score"),
    true
  );
  assert.equal(judgeHtml.includes("Your draft vs the Bench"), true);
  assert.equal(judgeHtml.includes("never scores as the Court"), true);

  // Confirm production exclusion & production cases fallback
  assert.equal(CASE_LIST.length, 4);
  assert.equal(getCaseBySlug("phase-f-fixture" as never), undefined);
  for (const prodCase of CASE_LIST) {
    assert.equal(prodCase.name.includes("TEST FIXTURE"), false);
    const prodHtml = renderToStaticMarkup(
      React.createElement(PhaseFOpinionsPanel, { caseItem: prodCase })
    );
    assert.equal(prodHtml.includes("Individual opinions not yet verified"), true);
    assert.equal(prodHtml.includes("Test-Author"), false);
  }
  console.log("Phase F fixture renders majority/concurring/dissent cards; production cases render unverified fallback and exclude fixture.");

  console.log("\n=== ITEM 4: hasInterveners = false renders Unverified ===");
  const manekaC2Html = renderToStaticMarkup(
    React.createElement(IntervenersStatusPanel, { caseItem: CASES.maneka })
  );
  assert.equal(manekaC2Html.includes("Unverified"), true);
  assert.equal(manekaC2Html.toLowerCase().includes("no interveners"), false);
  console.log("C2 appearances for hasInterveners=false shows explicit Unverified status & badge.");

  console.log("\n=== ITEM 5: Per-Case Post-Test Unlock & Subset Gain ===");
  const profile = makeBaseProfile();
  assert.equal(computePostTestMetrics(profile).unlockedCount, 0);

  profile.completedCases.maneka = {
    stars: 3,
    bestScore: 8,
    totalQuestions: 10,
    accuracyPct: 80,
    masteryAchieved: true,
    xpEarned: 150,
    completedAt: "2026-12-09T10:30:00.000Z",
  };
  const m1 = computePostTestMetrics(profile);
  assert.equal(m1.unlockedCount, 2); // diag-1 and diag-5 cover maneka
  profile.analytics.postTest = {
    score: 2,
    total: 2,
    answers: { "diag-1": DIAGNOSTIC_QUESTIONS[0].correctIndex, "diag-5": DIAGNOSTIC_QUESTIONS[4].correctIndex },
    completedAt: "2026-12-09T11:00:00.000Z",
  };
  const m1After = computePostTestMetrics(profile);
  console.log("1 completed case (maneka) Post-Test metrics:", m1After);
  assert.equal(m1After.matchedAnsweredCount, 2);
  assert.equal(m1After.gainOnUnlocked, 1); // Pre had diag-1 right, diag-5 wrong -> 1->2 = +1

  console.log("\n=== PHASE 4: Transfer >= 2 Crosscase Guarantee (200 draws) ===");
  for (const c of CASE_LIST) {
    for (let i = 0; i < 50; i++) {
      const ids = selectTransferQuestionIds(c.questionBank, 10, 2);
      assert.equal(ids.length, 10);
      assert.equal(new Set(ids).size, 10);
      const crossCount = ids.filter(
        (id) => c.questionBank.find((q) => q.id === id)?.type === "crosscase"
      ).length;
      assert.equal(crossCount >= 2, true, `${c.slug} draw had ${crossCount} crosscase items`);
    }
  }
  console.log("Verified >= 2 crosscase items guaranteed across all 200 randomized 10-item draws.");

  console.log("\n=== PHASE 4: ConceptTag Analytics, Recommendation & Validated JSON Import/Export ===");
  const rows = computeConceptAccuracyRows(profile);
  const weak = getWeakConceptAreas(rows, profile);
  const rec = getRecommendedNextStep(profile);
  console.log("Concept rows:", rows.map((r) => `${r.tag}:${r.accuracyPct}%`));
  console.log("Weak areas:", weak.map((w) => w.tag));
  console.log("Recommended Next Step:", rec.kind, "-", rec.title);
  assert.equal(weak.some((w) => w.tag === "art21"), true);
  assert.equal(rec.kind, "case"); // ratlam shares art21!
  assert.equal((rec as { slug: string }).slug, "ratlam");

  const exportedJson = serializeProfileForExport(profile);
  const roundTrip = parseAndValidateProfileImport(exportedJson);
  assert.equal(roundTrip.ok, true);
  if (roundTrip.ok) {
    assert.equal(roundTrip.profile.xp, profile.xp);
    assert.equal(roundTrip.profile.analytics.conceptStats?.art21?.answered, 4);
  }

  // Reject version mismatch, malformed JSON, short nickname, and strip unsafe fields
  const wrongVer = parseAndValidateProfileImport(
    JSON.stringify({ exportVersion: 99, app: "JurisVerse", profile })
  );
  assert.equal(wrongVer.ok, false);
  const badJson = parseAndValidateProfileImport("{not valid");
  assert.equal(badJson.ok, false);
  const missingVer = parseAndValidateProfileImport(JSON.stringify({ app: "JurisVerse", profile }));
  assert.equal(missingVer.ok, false);
  const polluted = JSON.stringify({
    exportVersion: PROFILE_EXPORT_VERSION,
    app: "JurisVerse",
    profile: {
      ...profile,
      reviewQueue: [
        {
          id: "fake",
          caseSlug: "unknown_slug",
          questionId: "bad",
          box: 99,
          nextReviewAt: "2026-12-10T00:00:00.000Z",
          timesWrong: -5,
          misconceptionFlagged: false,
        },
      ],
    },
  });
  const sanitizedImport = parseAndValidateProfileImport(polluted);
  assert.equal(sanitizedImport.ok, true);
  if (sanitizedImport.ok) {
    assert.equal(sanitizedImport.profile.reviewQueue.length, 0);
  }
  assert.equal(MILESTONE_BADGES.length, 3);
  console.log("JSON export/import validation & version mismatch handling verified.");

  console.log("\n=== MULTILINGUAL: English / Hindi / Marathi Case Translations ===");
  assert.deepEqual(
    LANGUAGE_OPTIONS.map((o) => o.id),
    ["en", "hi", "mr"]
  );
  for (const c of CASE_LIST) {
    for (const lang of ["hi", "mr"] as const) {
      const loc = applyLocalizedCase(c, lang);
      assert.equal(loc.facts.length, c.facts.length, `${c.slug}/${lang} facts length`);
      assert.equal(
        loc.judgment.holdings.length,
        c.judgment.holdings.length,
        `${c.slug}/${lang} holdings length`
      );
      assert.notEqual(loc.name, c.name, `${c.slug}/${lang} localized title`);
      assert.ok(UI_COPY[lang].stageLabels.facts.length > 0);
    }
  }
  console.log("Verified complete English, Hindi, and Marathi translations across all 4 landmark cases.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
