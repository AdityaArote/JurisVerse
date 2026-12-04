import type { CaseSlug, LandmarkCase } from "@/app/types/case";
import { manekaGandhiCase } from "./maneka-gandhi";
import { ratlamCase } from "./ratlam-municipality";
import { kesavanandaCase } from "./kesavananda-bharati";
import { vishakaCase } from "./vishaka-guidelines";

export const CASES: Record<CaseSlug, LandmarkCase> = {
  maneka: manekaGandhiCase,
  ratlam: ratlamCase,
  kesavananda: kesavanandaCase,
  vishaka: vishakaCase,
};

export const CASE_LIST: LandmarkCase[] = [
  manekaGandhiCase,
  kesavanandaCase,
  ratlamCase,
  vishakaCase,
];

export function getCaseBySlug(slug: string): LandmarkCase | undefined {
  if (slug in CASES) {
    return CASES[slug as CaseSlug];
  }
  return undefined;
}

