"use client";

import { useCallback, useEffect, useState } from "react";
import { CASES } from "@/app/data/cases";
import type {
  CaseSessionProgress,
  CaseSlug,
  RoleType,
  StudentProfile,
} from "@/app/types/case";

const USERS_KEY = "jurisverse_users_v3";
const SESSION_KEY = "jurisverse_session_v3";

export const DEMO_EMAIL = "arjun.sharma@nludelhi.ac.in";
export const DEMO_PASS = "Juris2026!";
export const GUEST_EMAIL = "guest@jurisverse.local";

export function emptyCaseProgress(): CaseSessionProgress {
  return {
    discoveredFacts: [],
    collectedExhibits: [],
    visitedScenes: [],
    theoryChoices: {},
    judgmentRevealed: false,
    selectedRole: null,
    roleAnswerIndex: null,
    writtenArgument: "",
    quizAnswers: {},
    quizCompleted: false,
  };
}

function createGuestProfile(): StudentProfile {
  return {
    email: GUEST_EMAIL,
    name: "Guest Scholar",
    institution: "Open Constitutional Simulation",
    password: "",
    isGuest: true,
    xp: 0,
    badges: [],
    offlinePacks: ["maneka", "ratlam"],
    offlineMode: false,
    completedCases: {},
    caseProgress: {},
  };
}

function createDemoProfile(): StudentProfile {
  return {
    email: DEMO_EMAIL,
    name: "Arjun Sharma",
    institution: "National Law University, Delhi",
    password: DEMO_PASS,
    isGuest: false,
    xp: 135,
    badges: ["Fair Procedure Scholar"],
    offlinePacks: ["maneka", "ratlam"],
    offlineMode: false,
    completedCases: {
      maneka: {
        stars: 4,
        bestScore: 4,
        xpEarned: 135,
        completedAt: "2026-12-01T10:00:00.000Z",
      },
    },
    caseProgress: {},
  };
}

function loadUsersDatabase(): Record<string, StudentProfile> {
  if (typeof window === "undefined") {
    return { [GUEST_EMAIL]: createGuestProfile(), [DEMO_EMAIL]: createDemoProfile() };
  }
  let db: Record<string, StudentProfile> = {};
  try {
    db = JSON.parse(window.localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    db = {};
  }
  if (!db[GUEST_EMAIL]) db[GUEST_EMAIL] = createGuestProfile();
  if (!db[DEMO_EMAIL]) db[DEMO_EMAIL] = createDemoProfile();
  return db;
}

function persistUsersDatabase(db: Record<string, StudentProfile>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function useStudentStore() {
  const [profile, setProfile] = useState<StudentProfile>(createGuestProfile);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const db = loadUsersDatabase();
    const activeEmail = window.localStorage.getItem(SESSION_KEY) || GUEST_EMAIL;
    const active = db[activeEmail] || db[GUEST_EMAIL];
    persistUsersDatabase(db);
    const frame = window.requestAnimationFrame(() => {
      setProfile(active);
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const commitProfile = useCallback((updater: (prev: StudentProfile) => StudentProfile) => {
    setProfile((prev) => {
      const next = updater(prev);
      const db = loadUsersDatabase();
      db[next.email] = next;
      persistUsersDatabase(db);
      return next;
    });
  }, []);

  const getCaseProgress = useCallback(
    (slug: CaseSlug): CaseSessionProgress => {
      return profile.caseProgress[slug] || emptyCaseProgress();
    },
    [profile.caseProgress]
  );

  const updateCaseProgress = useCallback(
    (
      slug: CaseSlug,
      updater: (curr: CaseSessionProgress) => CaseSessionProgress,
      xpDelta = 0,
      xpReason?: string
    ) => {
      commitProfile((prev) => {
        const curr = prev.caseProgress[slug] || emptyCaseProgress();
        const nextCase = updater(curr);
        return {
          ...prev,
          xp: prev.xp + xpDelta,
          caseProgress: {
            ...prev.caseProgress,
            [slug]: nextCase,
          },
        };
      });
      if (xpDelta > 0 && xpReason) {
        notify(`+${xpDelta} XP • ${xpReason}`);
      }
    },
    [commitProfile, notify]
  );

  const discoverFact = useCallback(
    (slug: CaseSlug, index: number) => {
      const current = getCaseProgress(slug);
      if (current.discoveredFacts.includes(index)) return;
      updateCaseProgress(
        slug,
        (c) => ({ ...c, discoveredFacts: [...c.discoveredFacts, index] }),
        10,
        "Fact Discovered"
      );
    },
    [getCaseProgress, updateCaseProgress]
  );

  const toggleExhibit = useCallback(
    (slug: CaseSlug, exhibitId: string) => {
      updateCaseProgress(slug, (c) => {
        const exists = c.collectedExhibits.includes(exhibitId);
        return {
          ...c,
          collectedExhibits: exists
            ? c.collectedExhibits.filter((id) => id !== exhibitId)
            : [...c.collectedExhibits, exhibitId],
        };
      });
    },
    [updateCaseProgress]
  );

  const markSceneVisited = useCallback(
    (slug: CaseSlug, sceneNumber: number) => {
      const current = getCaseProgress(slug);
      if (current.visitedScenes.includes(sceneNumber)) return;
      const nextCount = current.visitedScenes.length + 1;
      const bonus = nextCount === 3 ? 20 : 0;
      updateCaseProgress(
        slug,
        (c) => ({ ...c, visitedScenes: [...c.visitedScenes, sceneNumber] }),
        bonus,
        bonus ? "Storyboard Completed" : undefined
      );
    },
    [getCaseProgress, updateCaseProgress]
  );

  const setTheoryChoice = useCallback(
    (slug: CaseSlug, decisionId: string, optionId: string) => {
      updateCaseProgress(slug, (c) => ({
        ...c,
        theoryChoices: { ...c.theoryChoices, [decisionId]: optionId },
      }));
    },
    [updateCaseProgress]
  );

  const revealJudgment = useCallback(
    (slug: CaseSlug) => {
      const current = getCaseProgress(slug);
      if (current.judgmentRevealed) return;
      updateCaseProgress(
        slug,
        (c) => ({ ...c, judgmentRevealed: true }),
        20,
        "Judgment Analyzed"
      );
    },
    [getCaseProgress, updateCaseProgress]
  );

  const selectRole = useCallback(
    (slug: CaseSlug, role: RoleType | null) => {
      updateCaseProgress(slug, (c) => ({
        ...c,
        selectedRole: role,
        roleAnswerIndex: null,
      }));
    },
    [updateCaseProgress]
  );

  const answerRoleQuestion = useCallback(
    (slug: CaseSlug, optionIndex: number, isCorrect: boolean) => {
      const current = getCaseProgress(slug);
      if (current.roleAnswerIndex !== null) return;
      updateCaseProgress(
        slug,
        (c) => ({ ...c, roleAnswerIndex: optionIndex }),
        isCorrect ? 30 : 0,
        isCorrect ? "Winning Courtroom Submission" : undefined
      );
    },
    [getCaseProgress, updateCaseProgress]
  );

  const setWrittenArgument = useCallback(
    (slug: CaseSlug, text: string) => {
      updateCaseProgress(slug, (c) => ({ ...c, writtenArgument: text }));
    },
    [updateCaseProgress]
  );

  const answerQuizQuestion = useCallback(
    (slug: CaseSlug, questionId: string, optionIndex: number, isCorrect: boolean) => {
      const current = getCaseProgress(slug);
      if (current.quizAnswers[questionId] !== undefined) return;
      updateCaseProgress(
        slug,
        (c) => ({
          ...c,
          quizAnswers: { ...c.quizAnswers, [questionId]: optionIndex },
        }),
        isCorrect ? 15 : 0,
        isCorrect ? "Correct Quiz Answer" : undefined
      );
    },
    [getCaseProgress, updateCaseProgress]
  );

  const completeQuiz = useCallback(
    (slug: CaseSlug) => {
      const item = CASES[slug];
      commitProfile((prev) => {
        const cp = prev.caseProgress[slug] || emptyCaseProgress();
        const score = item.quiz.reduce(
          (acc, q) => (cp.quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
          0
        );
        const prevRec = prev.completedCases[slug];
        const unlockedBadge =
          score >= 3 && !prev.badges.includes(item.badgeTitle)
            ? [...prev.badges, item.badgeTitle]
            : prev.badges;

        return {
          ...prev,
          badges: unlockedBadge,
          completedCases: {
            ...prev.completedCases,
            [slug]: {
              stars: Math.max(prevRec?.stars || 0, score),
              bestScore: Math.max(prevRec?.bestScore || 0, score),
              xpEarned: prev.xp,
              completedAt: new Date().toISOString(),
            },
          },
          caseProgress: {
            ...prev.caseProgress,
            [slug]: { ...cp, quizCompleted: true },
          },
        };
      });
      notify(`Case mastery recorded for ${item.shortTitle}!`);
    },
    [commitProfile, notify]
  );

  const resetCaseProgress = useCallback(
    (slug: CaseSlug) => {
      updateCaseProgress(slug, () => emptyCaseProgress());
      notify("Case progress cleared for replay.");
    },
    [updateCaseProgress, notify]
  );

  const toggleOfflineMode = useCallback(() => {
    commitProfile((prev) => {
      const nextMode = !prev.offlineMode;
      notify(
        nextMode
          ? "Offline Study Mode enabled: cached case packs prioritized."
          : "Online Mode active."
      );
      return { ...prev, offlineMode: nextMode };
    });
  }, [commitProfile, notify]);

  const toggleOfflinePack = useCallback(
    (slug: CaseSlug) => {
      const caseData = CASES[slug];
      const willSave = !profile.offlinePacks.includes(slug);
      if (willSave && typeof window !== "undefined" && "caches" in window) {
        const urls = Array.from(
          new Set([
            `/cases/${slug}`,
            caseData.heroImage,
            ...caseData.storyboard.map((p) => p.imageSrc),
          ])
        );
        window.caches
          .open("jurisverse-pwa-v1")
          .then((cache) =>
            Promise.allSettled(urls.map((u) => cache.add(u).catch(() => undefined)))
          )
          .catch(() => undefined);
      }
      commitProfile((prev) => {
        const exists = prev.offlinePacks.includes(slug);
        const nextPacks = exists
          ? prev.offlinePacks.filter((s) => s !== slug)
          : [...prev.offlinePacks, slug];
        notify(
          exists
            ? `Removed offline pack for ${caseData.shortTitle}.`
            : `Saved ${caseData.shortTitle} & storyboard assets for offline study.`
        );
        return { ...prev, offlinePacks: nextPacks };
      });
    },
    [commitProfile, notify, profile.offlinePacks]
  );

  const signIn = useCallback(
    (email: string, password: string): { ok: boolean; error?: string } => {
      const key = email.trim().toLowerCase();
      const db = loadUsersDatabase();
      const found = db[key];
      if (!found || found.isGuest) {
        return { ok: false, error: "No student account found for that email/ID." };
      }
      if (found.password !== password) {
        return { ok: false, error: "Incorrect password. Try again or reset password." };
      }
      window.localStorage.setItem(SESSION_KEY, key);
      setProfile(found);
      notify(`Welcome to Court, ${found.name}!`);
      return { ok: true };
    },
    [notify]
  );

  const signInDemo = useCallback(() => {
    const db = loadUsersDatabase();
    const demo = db[DEMO_EMAIL] || createDemoProfile();
    db[DEMO_EMAIL] = demo;
    persistUsersDatabase(db);
    window.localStorage.setItem(SESSION_KEY, DEMO_EMAIL);
    setProfile(demo);
    notify(`Signed in as ${demo.name} (Demo Scholar)`);
  }, [notify]);

  const signUp = useCallback(
    (name: string, institution: string, email: string, password: string): { ok: boolean; error?: string } => {
      const key = email.trim().toLowerCase();
      const db = loadUsersDatabase();
      if (db[key]) {
        return { ok: false, error: "An account with this email already exists." };
      }
      const created: StudentProfile = {
        email: key,
        name: name.trim(),
        institution: institution.trim(),
        password,
        isGuest: false,
        xp: 0,
        badges: [],
        offlinePacks: ["maneka", "ratlam"],
        offlineMode: false,
        completedCases: {},
        caseProgress: {},
      };
      db[key] = created;
      persistUsersDatabase(db);
      window.localStorage.setItem(SESSION_KEY, key);
      setProfile(created);
      notify(`Welcome, ${created.name}! Profile created.`);
      return { ok: true };
    },
    [notify]
  );

  const resetPassword = useCallback((email: string, newPassword: string): { ok: boolean; error?: string } => {
    const key = email.trim().toLowerCase();
    const db = loadUsersDatabase();
    if (!db[key] || db[key].isGuest) {
      return { ok: false, error: "No registered student account matches that email." };
    }
    db[key] = { ...db[key], password: newPassword };
    persistUsersDatabase(db);
    return { ok: true };
  }, []);

  const switchToGuest = useCallback(() => {
    const db = loadUsersDatabase();
    window.localStorage.setItem(SESSION_KEY, GUEST_EMAIL);
    setProfile(db[GUEST_EMAIL] || createGuestProfile());
    notify("Switched to Guest Scholar mode.");
  }, [notify]);

  const clearGuestProgress = useCallback(() => {
    const fresh = createGuestProfile();
    const db = loadUsersDatabase();
    db[GUEST_EMAIL] = fresh;
    persistUsersDatabase(db);
    window.localStorage.setItem(SESSION_KEY, GUEST_EMAIL);
    setProfile(fresh);
    notify("Browser progress cleared.");
  }, [notify]);

  return {
    profile,
    hydrated,
    toast,
    notify,
    getCaseProgress,
    discoverFact,
    toggleExhibit,
    markSceneVisited,
    setTheoryChoice,
    revealJudgment,
    selectRole,
    answerRoleQuestion,
    setWrittenArgument,
    answerQuizQuestion,
    completeQuiz,
    resetCaseProgress,
    toggleOfflineMode,
    toggleOfflinePack,
    signIn,
    signInDemo,
    signUp,
    resetPassword,
    switchToGuest,
    clearGuestProgress,
  };
}

