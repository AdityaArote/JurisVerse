import type { CameraPreset } from "@/app/types/case";

export type ShotId =
  | "establishing_wide"
  | "bench_wide"
  | "judge_closeup_1"
  | "judge_closeup_2"
  | "judge_closeup_3"
  | "judge_closeup_4"
  | "judge_closeup_5"
  | "judge_closeup_6"
  | "judge_closeup_7"
  | "podium_pov"
  | "counsel_petitioner"
  | "opposing_counsel"
  | "constitution_insert"
  | "gallery_reverse"
  | "judgment_wide";

export interface ShotDefinition {
  id: ShotId;
  label: string;
  shortLabel: string;
  category: "primary" | "bench_closeup" | "cinematic";
  position: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
  transitionMs: number;
  ease: "easeInOutCubic" | "easeOutExpo" | "criticallyDamped";
  drift: {
    amp: number;
    speed: number;
  };
  /** Optional slow dolly-in units per second during sustained speeches */
  dollyInSpeed?: number;
}

export const SHOT_LIBRARY: Record<ShotId, ShotDefinition> = {
  establishing_wide: {
    id: "establishing_wide",
    label: "Wide Hall",
    shortLabel: "Wide",
    category: "primary",
    position: [0, 2.75, 8.75],
    lookAt: [0, 1.45, -3.1],
    fov: 44,
    transitionMs: 1400,
    ease: "easeInOutCubic",
    drift: { amp: 0.045, speed: 0.24 },
  },
  bench_wide: {
    id: "bench_wide",
    label: "Constitution Bench",
    shortLabel: "Bench",
    category: "primary",
    position: [0, 2.45, 0.85],
    lookAt: [0, 2.05, -4.65],
    fov: 42,
    transitionMs: 1200,
    ease: "easeInOutCubic",
    drift: { amp: 0.025, speed: 0.22 },
  },
  podium_pov: {
    id: "podium_pov",
    label: "Advocate Podium POV",
    shortLabel: "Podium",
    category: "primary",
    // First-person advocate position just behind/above the central lectern facing the Bench
    position: [-0.04, 1.88, -0.58],
    lookAt: [0, 1.98, -4.1],
    fov: 45,
    transitionMs: 1100,
    ease: "criticallyDamped",
    drift: { amp: 0.018, speed: 0.28 },
    dollyInSpeed: 0.025,
  },
  counsel_petitioner: {
    id: "counsel_petitioner",
    label: "Petitioner Counsel",
    shortLabel: "Counsel",
    category: "primary",
    position: [-4.45, 1.82, 0.25],
    lookAt: [-2.55, 1.15, 1.65],
    fov: 44,
    transitionMs: 1150,
    ease: "easeInOutCubic",
    drift: { amp: 0.022, speed: 0.25 },
  },
  opposing_counsel: {
    id: "opposing_counsel",
    label: "Union / State Bench",
    shortLabel: "State",
    category: "primary",
    position: [4.45, 1.82, 0.25],
    lookAt: [2.45, 1.15, 1.65],
    fov: 44,
    transitionMs: 1150,
    ease: "easeInOutCubic",
    drift: { amp: 0.022, speed: 0.25 },
    dollyInSpeed: 0.02,
  },
  constitution_insert: {
    id: "constitution_insert",
    label: "Constitution Insert",
    shortLabel: "Constitution",
    category: "primary",
    position: [2.72, 1.52, 2.18],
    lookAt: [2.25, 0.96, 1.25],
    fov: 38,
    transitionMs: 1050,
    ease: "easeOutExpo",
    drift: { amp: 0.012, speed: 0.2 },
  },
  gallery_reverse: {
    id: "gallery_reverse",
    label: "Gallery Reverse",
    shortLabel: "Gallery",
    category: "cinematic",
    position: [-2.6, 2.15, -1.95],
    lookAt: [0.2, 1.25, 3.8],
    fov: 46,
    transitionMs: 1300,
    ease: "easeInOutCubic",
    drift: { amp: 0.032, speed: 0.2 },
  },
  judgment_wide: {
    id: "judgment_wide",
    label: "Judgment Wide",
    shortLabel: "Judgment",
    category: "cinematic",
    position: [0.3, 2.35, 3.2],
    lookAt: [0, 2.25, -4.8],
    fov: 42,
    transitionMs: 1550,
    ease: "easeInOutCubic",
    drift: { amp: 0.02, speed: 0.16 },
    dollyInSpeed: 0.03,
  },
  judge_closeup_1: {
    id: "judge_closeup_1",
    label: "Justice 1 (Far Left)",
    shortLabel: "Justice 1",
    category: "bench_closeup",
    position: [-3.15, 2.02, -1.85],
    lookAt: [-3.2, 1.95, -3.96],
    fov: 34,
    transitionMs: 950,
    ease: "criticallyDamped",
    drift: { amp: 0.01, speed: 0.26 },
  },
  judge_closeup_2: {
    id: "judge_closeup_2",
    label: "Justice 2 (Left)",
    shortLabel: "Justice 2",
    category: "bench_closeup",
    position: [-1.55, 2.02, -1.85],
    lookAt: [-1.6, 1.95, -3.96],
    fov: 34,
    transitionMs: 950,
    ease: "criticallyDamped",
    drift: { amp: 0.01, speed: 0.26 },
  },
  judge_closeup_3: {
    id: "judge_closeup_3",
    label: "Justice 3 (Inner Left)",
    shortLabel: "Justice 3",
    category: "bench_closeup",
    position: [-0.82, 2.06, -1.8],
    lookAt: [-0.45, 1.98, -3.96],
    fov: 34,
    transitionMs: 950,
    ease: "criticallyDamped",
    drift: { amp: 0.01, speed: 0.26 },
  },
  judge_closeup_4: {
    id: "judge_closeup_4",
    label: "Chief Justice (Center)",
    shortLabel: "Chief Justice",
    category: "bench_closeup",
    position: [0.05, 2.08, -1.78],
    lookAt: [0, 2.0, -3.96],
    fov: 33,
    transitionMs: 950,
    ease: "criticallyDamped",
    drift: { amp: 0.01, speed: 0.24 },
  },
  judge_closeup_5: {
    id: "judge_closeup_5",
    label: "Justice 5 (Inner Right)",
    shortLabel: "Justice 5",
    category: "bench_closeup",
    position: [0.85, 2.05, -1.8],
    lookAt: [0.55, 1.96, -3.96],
    fov: 34,
    transitionMs: 950,
    ease: "criticallyDamped",
    drift: { amp: 0.01, speed: 0.26 },
  },
  judge_closeup_6: {
    id: "judge_closeup_6",
    label: "Justice 6 (Right)",
    shortLabel: "Justice 6",
    category: "bench_closeup",
    position: [1.65, 2.02, -1.85],
    lookAt: [1.6, 1.95, -3.96],
    fov: 34,
    transitionMs: 950,
    ease: "criticallyDamped",
    drift: { amp: 0.01, speed: 0.26 },
  },
  judge_closeup_7: {
    id: "judge_closeup_7",
    label: "Justice 7 (Far Right)",
    shortLabel: "Justice 7",
    category: "bench_closeup",
    position: [3.15, 2.02, -1.85],
    lookAt: [3.2, 1.95, -3.96],
    fov: 34,
    transitionMs: 950,
    ease: "criticallyDamped",
    drift: { amp: 0.01, speed: 0.26 },
  },
};

export const PRESET_TO_SHOT_ID: Record<CameraPreset, ShotId> = {
  hall: "establishing_wide",
  bench: "bench_wide",
  podium: "podium_pov",
  petitioner: "counsel_petitioner",
  state: "opposing_counsel",
  constitution: "constitution_insert",
};

export const SHOT_TO_PRESET: Partial<Record<ShotId, CameraPreset>> = {
  establishing_wide: "hall",
  bench_wide: "bench",
  podium_pov: "podium",
  counsel_petitioner: "petitioner",
  opposing_counsel: "state",
  constitution_insert: "constitution",
};

export const SHOTS_MENU_PRIMARY: ShotId[] = [
  "establishing_wide",
  "bench_wide",
  "podium_pov",
  "counsel_petitioner",
  "opposing_counsel",
  "constitution_insert",
];

