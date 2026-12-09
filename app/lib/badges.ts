export const MILESTONE_BADGE_TITLES = {
  SEVEN_DAY_STREAK: "7-Day Chambers Streak",
  MISCONCEPTION_CLEARED: "Misconception Cleared",
  BENCH_DECORUM_EXEMPLAR: "Bench Decorum Exemplar",
} as const;

export interface MilestoneBadgeMeta {
  title: string;
  description: string;
}

export const MILESTONE_BADGES: MilestoneBadgeMeta[] = [
  {
    title: MILESTONE_BADGE_TITLES.SEVEN_DAY_STREAK,
    description: "Complete daily Chambers Review on 7 separate days.",
  },
  {
    title: MILESTONE_BADGE_TITLES.MISCONCEPTION_CLEARED,
    description: "Resolve a flagged confident misconception accurately in Chambers Review.",
  },
  {
    title: MILESTONE_BADGE_TITLES.BENCH_DECORUM_EXEMPLAR,
    description: "Achieve 5/5 Supreme Court Procedure & Decorum in oral proceedings.",
  },
];
