"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CASE_LIST } from "@/app/data/cases";
import { CASE_TRANSLATIONS } from "@/app/data/cases/translations";
import { getRankForXp } from "@/app/data/ranks";
import { LANGUAGE_OPTIONS, UI_COPY } from "@/app/lib/i18n";
import type { CameraPreset, CaseSlug, SupportedLanguage } from "@/app/types/case";
import { useStudentStore } from "@/app/hooks/useStudentStore";
import { CourtroomViewport } from "./components/courtroom/CourtroomViewport";
import { JurisVerseNav } from "./components/JurisVerseNav";
import { LuminousType } from "./components/ui/LuminousType";
import { KineticText } from "./components/ui/kinetic-text";
import { DossierModal } from "./components/modals/DossierModal";
import { ProfileAuthModal } from "./components/modals/ProfileAuthModal";
import { ChambersReviewModal } from "./components/modals/ChambersReviewModal";
import { DiagnosticTestModal } from "./components/modals/DiagnosticTestModal";
import { DoctrineMap } from "./components/DoctrineMap";
import { GradientButton } from "./components/ui/gradient-button";
import { CardSpotlight } from "./components/ui/card-spotlight";
import { CometCard } from "./components/ui/comet-card";
import { LayoutTextFlip } from "./components/ui/layout-text-flip";
import { ShinyButton } from "./components/ui/shiny-button";
import { Archive, BookOpen, ChevronUp, GitBranch, Layers, Scale, X } from "lucide-react";

const HERO_NAV_ITEMS = [
  { label: "Courtroom", href: "#courtroom" },
  { label: "Cases", href: "#cases" },
  { label: "Doctrine Map", href: "#doctrine-map" },
  { label: "Archive", href: "#archive" },
];

const HERO_CAMERAS: { id: CameraPreset; label: string }[] = [
  { id: "hall", label: "Wide" },
  { id: "bench", label: "Bench" },
  { id: "podium", label: "Podium" },
  { id: "petitioner", label: "Counsel" },
];

interface CaseEditorialCopy {
  heroEyebrow: string;
  heroTagline: string;
  cardTag: string;
  hook: string;
  beforeBench: string;
}

const CASE_EDITORIAL: Record<CaseSlug, CaseEditorialCopy> = {
  maneka: {
    heroEyebrow: "SEVEN-JUDGE CONSTITUTION BENCH · 1978",
    heroTagline: "When a citizen’s passport was impounded without notice or reasons.",
    cardTag: "ARTICLES 14, 19 & 21",
    hook: "Her passport was impounded under Section 10(3)(c) with no prior notice or reasons. Seven Judges convene to weigh whether statutory procedure alone satisfies personal liberty.",
    beforeBench: "Can the State take away liberty by any procedure it chooses?",
  },
  kesavananda: {
    heroEyebrow: "THIRTEEN-JUDGE CONSTITUTION BENCH · 1973",
    heroTagline: "The historic clash over limits to Article 368 amending power.",
    cardTag: "ARTICLE 368 · AMENDING POWER",
    hook: "Parliament asserted unlimited authority under Article 368 after the 24th, 25th, and 29th Amendments. Thirteen Judges sit for 68 days to test whether amending power knows any bounds.",
    beforeBench: "Is there anything Parliament cannot amend?",
  },
  ratlam: {
    heroEyebrow: "SUPREME COURT BENCH · 1980",
    heroTagline: "Municipal treasury limits tested against urgent public sanitation.",
    cardTag: "SEC. 133 CrPC & PUBLIC DUTY",
    hook: "A town left its drains open beside homes and pleaded an empty treasury against a Magistrate’s Section 133 CrPC order. Step up to the podium to argue civic duty vs. fiscal limits.",
    beforeBench: "Can a municipality plead poverty to escape its statutory duty?",
  },
  vishaka: {
    heroEyebrow: "ARTICLE 32 PIL BENCH · 1997",
    heroTagline: "Testing workplace equality when Parliament has not yet legislated.",
    cardTag: "ARTICLES 14, 15, 19(1)(g) & 21",
    hook: "With no dedicated domestic law against workplace sexual harassment in 1997, women’s collectives seek direct Article 32 enforcement invoking Fundamental Rights and CEDAW.",
    beforeBench: "When the legislature is silent, can the Court act?",
  },
};

const subscribeReducedMotion = (cb: () => void) => {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReducedMotionSnapshot = () =>
  typeof window !== "undefined" &&
  Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
const getReducedMotionServerSnapshot = () => false;

export default function Home() {
  const store = useStudentStore();
  const [selectedSlug, setSelectedSlug] = useState<CaseSlug>("maneka");
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("hall");
  const [activeNavHref, setActiveNavHref] = useState("#courtroom");
  const [freeLook, setFreeLook] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [diagnosticKind, setDiagnosticKind] = useState<"pre" | "post" | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFreeLook(false);
    };
    window.addEventListener("keydown", onKeyDown);

    const sectionIds = ["courtroom", "cases", "doctrine-map", "archive"] as const;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNavHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveNavHref("#archive");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const selectedCase =
    CASE_LIST.find((c) => c.slug === selectedSlug) || CASE_LIST[0];
  const selectedEditorial = CASE_EDITORIAL[selectedCase.slug];

  const rank = getRankForXp(store.profile.xp);

  const cleanCaseTitle = (fullName: string) =>
    fullName.replace(/\s*\(\d{4}\)$/, "");

  const shortIndexTitle = (shortTitle: string) =>
    shortTitle === "Vishaka Guidelines (1997)" ? "Vishaka (1997)" : shortTitle;

  const isLockedOffline = (slug: CaseSlug) =>
    store.profile.offlineMode && !store.profile.offlinePacks.includes(slug);

  return (
    <div className="min-h-screen bg-[#12100E] text-[#EFEAE0]">
      <a className="skip-link" href="#courtroom">
        Skip to courtroom
      </a>

      {/* SINGLE MINIMAL HEADER (max 64px height, safe-area-top aware) */}
      <header
        className="sticky top-0 z-40 border-b border-[rgba(239,234,224,0.14)] bg-[#12100E]/95 backdrop-blur-md"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 md:grid md:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label="Welcome to JurisVerse"
            className="flex shrink-0 items-center gap-2 md:justify-self-start"
          >
            <LayoutTextFlip
              text="Welcome to"
              words={["JurisVerse", "Supreme Court", "Case Archive"]}
              duration={3000}
              className="hidden whitespace-nowrap text-xs font-normal tracking-normal text-[#B5AE9F] drop-shadow-none xl:inline xl:text-sm"
              pillClassName="min-w-[156px] text-center rounded-[4px] border border-[rgba(200,169,106,0.38)] bg-[#1B1815] px-2.5 py-0.5 font-serif-display text-[18px] font-medium tracking-[-0.02em] text-[#EFEAE0] shadow-none ring-0 drop-shadow-none md:text-[20px] dark:bg-[#1B1815] dark:text-[#EFEAE0] dark:ring-0"
            />
          </Link>

          <JurisVerseNav
            items={HERO_NAV_ITEMS}
            activeHref={activeNavHref}
            onItemClick={(item) => {
              if (item.href) setActiveNavHref(item.href);
            }}
            className="hidden md:inline-flex md:justify-self-center"
          />

          <div className="flex items-center gap-3 md:justify-self-end">
            <GradientButton
              type="button"
              size="header"
              onClick={() => setReviewOpen(true)}
            >
              <Layers className="h-3 w-3 text-[#C8A96A]" />
              <span className="hidden sm:inline">Chambers Review</span>
              {store.profile.reviewQueue.length > 0 && (
                <span className="rounded-[2px] bg-[#C8A96A]/25 px-1.5 py-0.5 text-[9px] text-[#EFEAE0]">
                  {store.profile.reviewQueue.length}
                </span>
              )}
            </GradientButton>
            {!store.profile.isGuest && (
              <button
                type="button"
                onClick={() => setDossierOpen(true)}
                className="hidden text-[12px] font-normal text-[#C8A96A] transition hover:text-[#F3ECDD] sm:inline"
              >
                Lv.{rank.level} · {store.profile.xp} XP
              </button>
            )}
            <ShinyButton
              type="button"
              onClick={() => setAuthOpen(true)}
              className="rounded-[3px] px-4 py-1.5 font-mono-citation [&>span]:text-[10px] [&>span]:tracking-[0.14em]"
            >
              {store.profile.isGuest
                ? "Sign In"
                : `${store.profile.nickname.split(" ")[0]} · Switch`}
            </ShinyButton>
          </div>
        </div>
      </header>

      {store.toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-[3px] border border-[rgba(239,234,224,0.2)] bg-[#1B1815] px-4 py-2 font-mono-citation text-[#EFEAE0] shadow-xl"
        >
          {store.toast}
        </div>
      )}

      {/* HERO: UNOBSTRUCTED 3D COURTROOM IN UPPER 65% + EDITORIAL ANCHORS */}
      <section
        id="courtroom"
        aria-label="Supreme Court Interactive Chamber"
        className="relative w-full overflow-hidden border-b border-[rgba(239,234,224,0.14)] bg-[#12100E]"
      >
        {/* Desktop full viewport height minus 64px header; Mobile leaves clean space below canvas */}
        <div className="relative h-[54svh] min-h-[340px] w-full md:h-[calc(100svh-64px)] md:min-h-[600px] md:max-h-[860px]">
          <CourtroomViewport
            preset={cameraPreset}
            onChangePreset={setCameraPreset}
            freeLook={freeLook}
            reducedMotion={reducedMotion}
            speakerHoldMs={0}
            caseTitle={selectedCase.name}
            citation={selectedCase.citation}
            heroMode
            fullHeight
            minimalHero
          />

          {/* Restrained bottom vignette preserving hero headline contrast without obscuring the chamber */}
          <div
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "linear-gradient(to top, rgba(14,13,12,0.88) 14%, rgba(14,13,12,0.44) 36%, rgba(18,16,14,0) 62%, rgba(18,16,14,0.14) 100%)",
            }}
          />

          {/* DESKTOP BOTTOM OVERLAY (anchored below unobstructed upper 65%) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto hidden max-w-[1440px] items-end justify-between gap-6 px-8 pb-8 md:flex">
            {/* Bottom-Left Anchor */}
            <div className="pointer-events-auto max-w-xl">
              <div className="font-mono-citation text-[#B5AE9F]">
                {selectedEditorial.heroEyebrow}
              </div>
              <LuminousType
                as="h1"
                text={cleanCaseTitle(selectedCase.name)}
                litColor="#F3ECDD"
                dimColor="rgba(243, 236, 221, 0.44)"
                glowColor="rgba(200, 169, 106, 0.34)"
                spotlightRadius={240}
                speed={0.58}
                reducedMotion={reducedMotion}
                className="font-serif-display mt-2 text-3xl font-medium leading-[1.08] lg:text-[42px]"
              />
              <div className="my-3 h-px w-12 bg-[#C8A96A]/75" />
              <p className="text-[13px] font-normal text-[#B5AE9F]">
                {selectedCase.citation.split("•")[0].trim()} · {selectedCase.articles}
              </p>
              <p className="mt-1 text-sm font-normal text-[#D8CFBE]">
                {selectedEditorial.heroTagline}
              </p>

              <div className="mt-5 flex items-center gap-5">
                {isLockedOffline(selectedCase.slug) ? (
                  <button
                    type="button"
                    onClick={() => store.toggleOfflinePack(selectedCase.slug)}
                    className="rounded-[3px] bg-[#F3ECDD] px-5 py-2.5 text-[12px] font-medium tracking-wide text-[#12100E] transition hover:bg-[#C8A96A]"
                  >
                    Download for Offline
                  </button>
                ) : (
                  <Link
                    href={`/cases/${selectedCase.slug}`}
                    className="rounded-[3px] bg-[#F3ECDD] px-5 py-2.5 text-[12px] font-medium tracking-wide text-[#12100E] transition hover:bg-[#C8A96A]"
                  >
                    Enter Hearing
                  </Link>
                )}
                <a
                  href="#cases"
                  className="text-[12px] font-normal text-[#B5AE9F] underline-offset-4 transition hover:text-[#F3ECDD] hover:underline"
                >
                  Read the Brief →
                </a>
              </div>
            </div>

            {/* Bottom-Center Single Translucent Camera Bar + Role Status */}
            <div className="pointer-events-auto flex flex-col items-center">
              <nav
                aria-label="Camera Presets"
                className="flex items-center rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E]/80 px-4 py-2 backdrop-blur-md"
              >
                {HERO_CAMERAS.map((cam, idx) => (
                  <span key={cam.id} className="inline-flex items-center">
                    {idx > 0 && (
                      <span
                        className="mx-2.5 text-[10px] text-[#9A9286]/50"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setFreeLook(false);
                        setCameraPreset(cam.id);
                      }}
                      className={`text-[12px] font-normal transition ${
                        !freeLook && cameraPreset === cam.id
                          ? "text-[#F3ECDD] underline decoration-[#C8A96A] underline-offset-4"
                          : "text-[#B5AE9F] hover:text-[#F3ECDD]"
                      }`}
                    >
                      {cam.label}
                    </button>
                  </span>
                ))}
                <span
                  className="mx-2.5 text-[10px] text-[#9A9286]/40"
                  aria-hidden="true"
                >
                  |
                </span>
                <button
                  type="button"
                  aria-pressed={freeLook}
                  onClick={() => setFreeLook((v) => !v)}
                  className={`text-[12px] font-normal transition ${
                    freeLook
                      ? "text-[#C8A96A] underline decoration-[#C8A96A] underline-offset-4"
                      : "text-[#B5AE9F] hover:text-[#F3ECDD]"
                  }`}
                >
                  Free Look
                </button>
              </nav>
              <div className="mt-2 font-mono-citation text-[10px] text-[#B5AE9F]/85">
                Appear as Petitioner, State, or Presiding Judge
              </div>
            </div>

            {/* Bottom-Right Minimal Numbered Case Index (01–04) */}
            <div className="pointer-events-auto w-64">
              {CASE_LIST.map((item, index) => {
                const active = item.slug === selectedSlug;
                const num = `0${index + 1}`;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setSelectedSlug(item.slug)}
                    className={`flex w-full items-center gap-3 border-b border-[rgba(239,234,224,0.14)] py-2 text-left text-[12px] transition last:border-b-0 ${
                      active
                        ? "text-[#F3ECDD]"
                        : "text-[#B5AE9F]/80 hover:text-[#F3ECDD]"
                    }`}
                  >
                    <span
                      className={`w-3 text-[10px] ${
                        active ? "text-[#C8A96A]" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    >
                      ▸
                    </span>
                    <span className="font-mono-citation w-5 text-[#B5AE9F]">
                      {num}
                    </span>
                    <span className="truncate font-normal">
                      {shortIndexTitle(item.shortTitle)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* MOBILE EDITORIAL CAPTION, SWIPEABLE CASE CHIPS & CTA (below 3D canvas, never covering it) */}
        <div className="border-t border-[rgba(239,234,224,0.12)] bg-[#0e0d0c] px-4 py-5 md:hidden">
          <div className="no-scrollbar mb-3 flex gap-1.5 overflow-x-auto pb-1">
            {CASE_LIST.map((item, idx) => {
              const active = item.slug === selectedSlug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setSelectedSlug(item.slug)}
                  className={`shrink-0 rounded-[3px] border px-2.5 py-1 text-[11px] font-medium transition ${
                    active
                      ? "border-[#C8A96A] bg-[#1B1815] text-[#F3ECDD]"
                      : "border-[rgba(239,234,224,0.14)] bg-[#12100E] text-[#B5AE9F]"
                  }`}
                >
                  0{idx + 1} · {shortIndexTitle(item.shortTitle)}
                </button>
              );
            })}
          </div>
          <div className="font-mono-citation text-[#B5AE9F]">
            {selectedEditorial.heroEyebrow}
          </div>
          <LuminousType
            as="h1"
            text={cleanCaseTitle(selectedCase.name)}
            litColor="#F3ECDD"
            dimColor="rgba(243, 236, 221, 0.44)"
            glowColor="rgba(200, 169, 106, 0.34)"
            spotlightRadius={170}
            speed={0.58}
            reducedMotion={reducedMotion}
            className="font-serif-display mt-1.5 text-2xl font-medium leading-[1.1]"
          />
          <div className="my-2.5 h-px w-10 bg-[#C8A96A]/75" />
          <p className="text-xs text-[#B5AE9F]">
            {selectedCase.citation.split("•")[0].trim()} · {selectedCase.articles}
          </p>
          <p className="mt-1 text-xs text-[#D8CFBE]">
            {selectedEditorial.heroTagline}
          </p>

          <div className="mt-4 flex items-center gap-4">
            <Link
              href={`/cases/${selectedCase.slug}`}
              className="rounded-[3px] bg-[#F3ECDD] px-5 py-2.5 text-xs font-medium text-[#12100E]"
            >
              Enter Hearing
            </Link>
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(239,234,224,0.2)] px-3.5 py-2.5 text-xs font-normal text-[#F3ECDD]"
            >
              <ChevronUp className="h-3.5 w-3.5 text-[#C8A96A]" />
              Camera &amp; Cases (0{CASE_LIST.findIndex((c) => c.slug === selectedSlug) + 1})
            </button>
          </div>
          <div className="mt-3 font-mono-citation text-[10px] text-[#B5AE9F]/85">
            Appear as Petitioner, State, or Presiding Judge
          </div>
        </div>
      </section>

      {/* BELOW THE FOLD: EDITORIAL CASE ARCHIVE (same Museum Nocturne palette) */}
      <section
        id="cases"
        aria-labelledby="editorial-cases-heading"
        className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono-citation text-[#C8A96A]">
              THE ARCHIVE · FOUR LANDMARK JUDGMENTS
            </div>
            <KineticText
              id="editorial-cases-heading"
              as="h2"
              text="Cases That Shaped the Republic"
              reducedMotion={reducedMotion}
              className="font-serif-display mt-2 text-3xl font-normal text-[#F3ECDD] sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-[1.65] text-[#B5AE9F]">
            Study the record. Then stand at the podium and argue it before the Bench.
          </p>
        </div>

        {/* Dramatic Case Archive 2x2 Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CASE_LIST.map((item, idx) => {
            const num = `0${idx + 1}`;
            const editorial = CASE_EDITORIAL[item.slug];
            const isDownloaded = store.profile.offlinePacks.includes(item.slug);
            const rec = store.profile.completedCases[item.slug];
            return (
              <CometCard
                key={item.slug}
                rotateDepth={5}
                translateDepth={6}
                className="h-full"
              >
                <CardSpotlight
                  radius={340}
                  color="#221910"
                  className="group flex h-full flex-col justify-between p-6 sm:p-8"
                >
                <div className="relative z-20">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-citation text-[#B5AE9F]">
                      {num} · {item.year} · {item.citation.split("•")[0].trim()}
                    </span>
                    <span className="font-mono-citation text-[#C8A96A]">
                      {editorial.cardTag}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-4 text-2xl font-normal text-[#F3ECDD] sm:text-[28px]">
                    {(() => {
                      const activeLang: SupportedLanguage =
                        store.profile.preferredLanguage || "en";
                      return activeLang === "en"
                        ? cleanCaseTitle(item.name)
                        : CASE_TRANSLATIONS[item.slug]?.[activeLang]?.name ||
                            cleanCaseTitle(item.name);
                    })()}
                  </h3>

                  <p className="mt-3 max-w-[52ch] text-sm leading-[1.65] text-[#B5AE9F]">
                    {editorial.hook}
                  </p>

                  <div className="mt-5 border-l border-[rgba(200,169,106,0.45)] pl-3.5">
                    <div className="font-mono-citation text-[10px] text-[#C8A96A]">
                      Before the Bench
                    </div>
                    <p className="font-serif-display mt-1 text-[17px] italic leading-snug text-[#D8CFBE]">
                      {editorial.beforeBench}
                    </p>
                  </div>
                </div>

                <div className="relative z-20 mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(239,234,224,0.1)] pt-4">
                  <Link
                    href={`/cases/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F3ECDD] underline-offset-4 transition hover:text-[#C8A96A] hover:underline"
                  >
                    <span>
                      {UI_COPY[store.profile.preferredLanguage || "en"].argueThisCase}
                    </span>
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#B5AE9F]">
                    <div
                      role="group"
                      aria-label={`Language for ${item.shortTitle}`}
                      className="inline-flex rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] p-0.5"
                    >
                      {LANGUAGE_OPTIONS.map((opt) => {
                        const active =
                          (store.profile.preferredLanguage || "en") === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => store.setPreferredLanguage(opt.id)}
                            title={opt.label}
                            className={`rounded-[2px] px-2 py-0.5 text-[10px] font-medium transition ${
                              active
                                ? "bg-[#C8A96A] text-[#12100E]"
                                : "text-[#9A9286] hover:text-[#F3ECDD]"
                            }`}
                          >
                            {opt.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                    {rec && (
                      <span className="font-mono-citation text-[#C8A96A]">
                        {rec.bestScore}/{rec.totalQuestions} ({rec.accuracyPct}%)
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => store.toggleOfflinePack(item.slug)}
                      className="font-mono-citation text-[#B5AE9F] transition hover:text-[#C8A96A]"
                    >
                      {isDownloaded ? "AVAILABLE OFFLINE" : "DOWNLOAD FOR OFFLINE"}
                    </button>
                  </div>
                </div>
                </CardSpotlight>
              </CometCard>
            );
          })}
        </div>
      </section>

      {/* CONSTITUTIONAL DOCTRINE MAP */}
      <section
        id="doctrine-map"
        aria-label="Constitutional Doctrine Map"
        className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-8"
      >
        <DoctrineMap
          masteredConcepts={store.profile.masteredConcepts}
          completedCases={store.profile.completedCases}
          unsealedSlugs={CASE_LIST.filter(
            (c) =>
              Boolean(store.profile.completedCases[c.slug]) ||
              Boolean(store.profile.caseProgress[c.slug]?.judgmentRevealed)
          ).map((c) => c.slug)}
        />
      </section>

      {/* ARCHIVAL COLOPHON FOOTER */}
      <footer
        id="archive"
        className="border-t border-[rgba(239,234,224,0.14)] bg-[#12100E] px-4 pb-24 pt-10 sm:px-8 md:py-10"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl space-y-1.5">
            <div className="font-mono-citation text-[#C8A96A]">
              Archival Notice
            </div>
            <p className="text-xs leading-[1.65] text-[#B5AE9F]">
              JurisVerse is a browser-first constitutional simulation. Dramatised for learning; read the full judgment in official Supreme Court Reports for verbatim legal text.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#9A9286]">
            <button
              type="button"
              onClick={() => setDossierOpen(true)}
              className="transition hover:text-[#EFEAE0]"
            >
              Student Dossier
            </button>
            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              className="transition hover:text-[#EFEAE0]"
            >
              {store.profile.isGuest ? "Local Nickname Profile" : "Switch Scholar"}
            </button>
            <Link href="/privacy" className="transition hover:text-[#EFEAE0]">
              Privacy &amp; Local Storage
            </Link>
          </div>
        </div>
      </footer>

      {/* MOBILE THUMB-REACHABLE BOTTOM TAB BAR (md:hidden; desktop >= 768px untouched) */}
      <nav
        aria-label="Mobile sections"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[rgba(239,234,224,0.16)] bg-[#12100E]/95 backdrop-blur-md md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        {(
          [
            { href: "#courtroom", label: "Courtroom", Icon: Scale },
            { href: "#cases", label: "Cases", Icon: BookOpen },
            { href: "#doctrine-map", label: "Doctrine", Icon: GitBranch },
            { href: "#archive", label: "Archive", Icon: Archive },
          ] as const
        ).map(({ href, label, Icon }) => {
          const active = activeNavHref === href;
          return (
            <a
              key={href}
              href={href}
              onClick={() => setActiveNavHref(href)}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium transition ${
                active ? "text-[#C8A96A]" : "text-[#9A9286] hover:text-[#EFEAE0]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </a>
          );
        })}
      </nav>

      {/* MOBILE THUMB-REACHABLE BOTTOM SHEET (Camera & 01–04 Case Index) */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/70 backdrop-blur-sm md:hidden"
          onMouseDown={() => setMobileDrawerOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Camera and Case Controls"
            onMouseDown={(e) => e.stopPropagation()}
            className="w-full rounded-t-[6px] border-t border-[rgba(239,234,224,0.2)] bg-[#1B1815] p-5 text-[#EFEAE0] shadow-2xl"
            style={{
              paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))",
            }}
          >
            <div className="flex items-center justify-between border-b border-[rgba(239,234,224,0.14)] pb-3">
              <span className="font-mono-citation text-[#C8A96A]">
                Chamber Controls
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close drawer"
                className="rounded-[3px] p-1 text-[#9A9286] hover:text-[#EFEAE0]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4">
              <div className="font-mono-citation text-[#9A9286]">
                Camera Angle
              </div>
              <div className="mt-2 grid grid-cols-4 gap-1.5">
                {HERO_CAMERAS.map((cam) => (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => {
                      setCameraPreset(cam.id);
                      setMobileDrawerOpen(false);
                    }}
                    className={`rounded-[3px] border py-2 text-xs font-medium transition ${
                      cameraPreset === cam.id
                        ? "border-[#C8A96A] bg-[#12100E] text-[#F3ECDD]"
                        : "border-[rgba(239,234,224,0.14)] text-[#B5AE9F]"
                    }`}
                  >
                    {cam.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <div className="font-mono-citation text-[#9A9286]">
                Select Precedent
              </div>
              <div className="mt-2 divide-y divide-[rgba(239,234,224,0.12)] border-y border-[rgba(239,234,224,0.12)]">
                {CASE_LIST.map((item, idx) => {
                  const active = item.slug === selectedSlug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => {
                        setSelectedSlug(item.slug);
                        setMobileDrawerOpen(false);
                      }}
                      className={`flex w-full items-center justify-between py-3 text-left text-xs ${
                        active ? "text-[#EFEAE0]" : "text-[#9A9286]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono-citation text-[#C8A96A]">
                          0{idx + 1}
                        </span>
                        <span>{shortIndexTitle(item.shortTitle)}</span>
                      </span>
                      <span className="font-mono-citation text-[10px]">
                        {item.articles}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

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
