/**
 * TEST-ONLY FIXTURE — STRICTLY EXCLUDED FROM PRODUCTION CASES & ROUTES.
 *
 * Supplies sourced separate opinions (majority, concurring, dissenting) to
 * verify Phase F separate-opinion card rendering without inventing authorship
 * or splits on the four production LandmarkCase files.
 */
import { CASES } from "@/app/data/cases";
import type { LandmarkCase } from "@/app/types/case";

export const PHASE_F_OPINIONS_FIXTURE_CASE: LandmarkCase = {
  ...CASES.maneka,
  name: "TEST FIXTURE · Hypothetical Multi-Opinion Constitutional Review",
  shortTitle: "TEST FIXTURE (Phase F Opinions)",
  citation: "Test Fixture Citation (Non-Production)",
  proceeding: {
    ...CASES.maneka.proceeding,
    recordStatus: "widely-reported-citation-pending",
    opinions: [
      {
        id: "fixture-op-majority",
        author: "Justice A. Test-Author (for Majority)",
        stance: "majority",
        voteLabel: "3:2 Majority (Test Fixture)",
        summary:
          "Fixture Majority: Upheld procedural fairness under Article 21 and articulated the proportionality safeguard for travel restrictions.",
        verificationStatus: "widely-reported-citation-pending",
      },
      {
        id: "fixture-op-concurring",
        author: "Justice B. Test-Author (Concurring)",
        stance: "concurring",
        voteLabel: "Concurring in Result (Test Fixture)",
        summary:
          "Fixture Concurrence: Agreed in reading natural justice into the statutory clause while reserving broader substantive review.",
        verificationStatus: "widely-reported-citation-pending",
      },
      {
        id: "fixture-op-dissent",
        author: "Justice C. Test-Author (Dissenting)",
        stance: "dissenting",
        voteLabel: "Dissent (Test Fixture)",
        summary:
          "Fixture Dissent: Would have deferred to legislative discretion under the statutory text without importing external due-process criteria.",
        verificationStatus: "widely-reported-citation-pending",
      },
    ],
  },
};
