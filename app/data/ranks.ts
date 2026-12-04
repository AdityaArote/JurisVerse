export interface JudicialRank {
  level: number;
  title: string;
  minXp: number;
  nextXp: number | null;
}

export const JUDICIAL_RANKS: JudicialRank[] = [
  { level: 1, title: "1st Year Law Scholar", minXp: 0, nextXp: 80 },
  { level: 2, title: "Junior Law Clerk", minXp: 80, nextXp: 180 },
  { level: 3, title: "Moot Court Finalist", minXp: 180, nextXp: 300 },
  { level: 4, title: "Constitutional Counsel", minXp: 300, nextXp: 450 },
  { level: 5, title: "Supreme Court Advocate", minXp: 450, nextXp: null },
];

export function getRankForXp(xp: number): JudicialRank {
  for (let i = JUDICIAL_RANKS.length - 1; i >= 0; i--) {
    if (xp >= JUDICIAL_RANKS[i].minXp) {
      return JUDICIAL_RANKS[i];
    }
  }
  return JUDICIAL_RANKS[0];
}

