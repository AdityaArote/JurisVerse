import type {
  BenchAuthorityChallenge,
  CaseSlug,
  LandmarkCase,
} from "@/app/types/case";
import { getCaseBySlug } from "@/app/data/cases";
import manekaHearingJson from "./maneka-gandhi.json";

export interface HearingArticleRef {
  article: string;
  title: string;
  summary: string;
  sourceUrl: string;
}

export interface HearingPrecedentRef {
  slug: string;
  name: string;
  year: number;
  citation: string;
  relevance: string;
}

export interface HearingQuestion {
  id: string;
  topic: string;
  difficulty: "core" | "advanced" | "challenge";
  judgeRole: string;
  questionSummary: string;
  strongKeywords: string[];
}

export interface HearingRebuttalTrigger {
  id: string;
  claimSummary: string;
  expectedUserResponseSummary: string;
  keywords: string[];
}

export interface HearingCaseData {
  slug: CaseSlug;
  title: string;
  shortTitle: string;
  year: number;
  citation: string;
  benchLabel: string;
  articles: HearingArticleRef[];
  coreDoctrine: {
    term: string;
    summary: string;
  };
  facts: string[];
  issues: string[];
  precedents: HearingPrecedentRef[];
  questionBank: HearingQuestion[];
  authorityChallenges: BenchAuthorityChallenge[];
  opposingCounsel: {
    roleTitle: string;
    summaryPoints: string[];
    rebuttalTriggers: HearingRebuttalTrigger[];
  };
  judgment: {
    headlineSummary: string;
    holdingSummaries: string[];
  };
}

function adaptLandmarkCaseToHearing(item: LandmarkCase): HearingCaseData {
  return {
    slug: item.slug,
    title: item.name.replace(/\s*\(\d{4}\)$/, ""),
    shortTitle: item.shortTitle,
    year: item.year,
    citation: item.citation,
    benchLabel: item.benchSize,
    articles: [
      {
        article: item.articles,
        title: "Constitutional Provision in Issue",
        summary: `Summary: ${item.constitutionalBackground}`,
        sourceUrl: item.judgment.officialPdfUrl,
      },
    ],
    coreDoctrine: {
      term: item.badgeTitle,
      summary: `Summary: ${item.judgment.takeaway}`,
    },
    facts: item.facts,
    issues: item.arguments.keyQuestions,
    precedents: [
      {
        slug: item.slug,
        name: item.shortTitle,
        year: item.year,
        citation: item.citation,
        relevance: `Summary: ${item.judgment.headline}`,
      },
    ],
    questionBank: item.authorityChallenges.map((ch, i) => ({
      id: ch.id,
      topic: ch.topic,
      difficulty: i === 0 ? "core" : i === 1 ? "advanced" : "challenge",
      judgeRole: ch.judgeRole,
      questionSummary: ch.questionSummary,
      strongKeywords: ch.hand
        .find((c) => c.id === ch.bestId)
        ?.title.toLowerCase()
        .split(/\W+/)
        .filter((w) => w.length > 3) || ["constitution", "article"],
    })),
    authorityChallenges: item.authorityChallenges,
    opposingCounsel: {
      roleTitle: item.arguments.stateTitle,
      summaryPoints: item.arguments.statePoints.map((pt) => `Summary: ${pt}`),
      rebuttalTriggers: [
        {
          id: `${item.slug}-reb-1`,
          claimSummary: `Summary: ${item.arguments.statePoints[0] || "State submission"}`,
          expectedUserResponseSummary: `Summary: ${item.arguments.petitionerPoints[0] || "Petitioner response"}`,
          keywords: ["constitution", "article", "rights", "duty", "fair"],
        },
      ],
    },
    judgment: {
      headlineSummary: `Summary: ${item.judgment.headline}`,
      holdingSummaries: item.judgment.holdings.map((h) => `Summary: ${h}`),
    },
  };
}

/**
 * Loads structured hearing data for a given case slug, using /data/cases/maneka-gandhi.json directly for Maneka Gandhi
 * enriched with the case's data-driven authorityChallenges, and projecting all other landmark cases cleanly.
 */
export function getHearingCaseData(slug: string): HearingCaseData | null {
  const base = getCaseBySlug(slug);
  if (slug === "maneka") {
    const jsonData = manekaHearingJson as Omit<HearingCaseData, "authorityChallenges">;
    return {
      ...jsonData,
      authorityChallenges: base?.authorityChallenges || [],
    };
  }
  if (!base) return null;
  return adaptLandmarkCaseToHearing(base);
}
