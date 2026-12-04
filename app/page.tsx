"use client";

import { useState } from "react";
import Link from "next/link";
import { CASE_LIST } from "@/app/data/cases";
import { getRankForXp } from "@/app/data/ranks";
import type { CameraPreset, CaseSlug } from "@/app/types/case";
import { useStudentStore } from "@/app/hooks/useStudentStore";
import { CourtroomViewport } from "./components/courtroom/CourtroomViewport";
import { DossierModal } from "./components/modals/DossierModal";
import { ProfileAuthModal } from "./components/modals/ProfileAuthModal";
import { ChevronUp, X } from "lucide-react";

const HERO_CAMERAS: { id: CameraPreset; label: string }[] = [
  { id: "hall", label: "Full Hall" },
  { id: "bench", label: "Bench" },
  { id: "podium", label: "Podium" },
  { id: "petitioner", label: "Counsel" },
];

export default function Home() {
  const store = useStudentStore();
  const [selectedSlug, setSelectedSlug] = useState<CaseSlug>("maneka");
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("hall");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const selectedCase =
    CASE_LIST.find((c) => c.slug === selectedSlug) || CASE_LIST[0];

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
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            className="font-serif-display text-[22px] font-medium tracking-[-0.02em] text-[#EFEAE0]"
          >
            JurisVerse
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 text-[13px] font-normal text-[#9A9286] md:flex"
          >
            <a href="#courtroom" className="transition hover:text-[#EFEAE0]">
              Courtroom
            </a>
            <a href="#cases" className="transition hover:text-[#EFEAE0]">
              Cases
            </a>
            <a href="#archive" className="transition hover:text-[#EFEAE0]">
              Archive
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {!store.profile.isGuest && (
              <button
                type="button"
                onClick={() => setDossierOpen(true)}
                className="hidden text-[12px] font-normal text-[#C2A26D] transition hover:text-[#EFEAE0] sm:inline"
              >
                Lv.{rank.level} · {store.profile.xp} XP
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                store.profile.isGuest ? setAuthOpen(true) : setDossierOpen(true)
              }
              className="rounded-[3px] border border-[rgba(239,234,224,0.22)] bg-transparent px-4 py-1.5 text-[12px] font-medium text-[#EFEAE0] transition hover:border-[#C2A26D] hover:text-[#C2A26D]"
            >
              {store.profile.isGuest
                ? "Sign In"
                : store.profile.name.split(" ")[0]}
            </button>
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
            caseTitle={selectedCase.name}
            citation={selectedCase.citation}
            heroMode
            fullHeight
            minimalHero
          />

          {/* Seamless vignette blending 3D floor into #12100E */}
          <div
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,16,14,0.25) 0%, rgba(18,16,14,0) 26%, rgba(18,16,14,0.22) 58%, rgba(18,16,14,0.92) 86%, #12100E 100%)",
            }}
          />

          {/* DESKTOP BOTTOM OVERLAY (anchored below unobstructed upper 65%) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto hidden max-w-[1440px] items-end justify-between gap-6 px-8 pb-8 md:flex">
            {/* Bottom-Left Anchor */}
            <div className="pointer-events-auto max-w-xl">
              <div className="font-mono-citation text-[#9A9286]">
                {selectedCase.benchSize}
              </div>
              <h1 className="font-serif-display mt-2 text-4xl font-normal leading-[1.04] text-[#EFEAE0] lg:text-[46px]">
                {cleanCaseTitle(selectedCase.name)}
              </h1>
              <p className="mt-2 text-[13px] font-normal text-[#9A9286]">
                {selectedCase.citation.split("•")[0].trim()} · {selectedCase.articles}
              </p>

              <div className="mt-5 flex items-center gap-5">
                {isLockedOffline(selectedCase.slug) ? (
                  <button
                    type="button"
                    onClick={() => store.toggleOfflinePack(selectedCase.slug)}
                    className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-[12px] font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D]"
                  >
                    Cache Case Offline
                  </button>
                ) : (
                  <Link
                    href={`/cases/${selectedCase.slug}`}
                    className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-[12px] font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D]"
                  >
                    Enter Hearing
                  </Link>
                )}
                <a
                  href="#cases"
                  className="text-[12px] font-normal text-[#9A9286] underline-offset-4 transition hover:text-[#EFEAE0] hover:underline"
                >
                  Read Summary →
                </a>
              </div>
            </div>

            {/* Bottom-Center Single Translucent Camera Bar */}
            <nav
              aria-label="Camera Presets"
              className="pointer-events-auto mb-0.5 flex items-center rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E]/75 px-4 py-2 backdrop-blur-md"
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
                    onClick={() => setCameraPreset(cam.id)}
                    className={`text-[12px] font-normal transition ${
                      cameraPreset === cam.id
                        ? "text-[#EFEAE0] underline decoration-[#C2A26D] underline-offset-4"
                        : "text-[#9A9286] hover:text-[#EFEAE0]"
                    }`}
                  >
                    {cam.label}
                  </button>
                </span>
              ))}
            </nav>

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
                        ? "text-[#EFEAE0]"
                        : "text-[#9A9286] hover:text-[#EFEAE0]"
                    }`}
                  >
                    <span
                      className={`w-3 text-[10px] ${
                        active ? "text-[#C2A26D]" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    >
                      ▸
                    </span>
                    <span className="font-mono-citation w-5 text-[#9A9286]">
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

        {/* MOBILE EDITORIAL CAPTION & CTA (below 3D canvas, never covering it) */}
        <div className="border-t border-[rgba(239,234,224,0.12)] bg-[#12100E] px-4 py-5 md:hidden">
          <div className="font-mono-citation text-[#9A9286]">
            {selectedCase.benchSize}
          </div>
          <h1 className="font-serif-display mt-1.5 text-3xl font-normal leading-[1.08] text-[#EFEAE0]">
            {cleanCaseTitle(selectedCase.name)}
          </h1>
          <p className="mt-1.5 text-xs text-[#9A9286]">
            {selectedCase.citation.split("•")[0].trim()} · {selectedCase.articles}
          </p>

          <div className="mt-4 flex items-center gap-4">
            <Link
              href={`/cases/${selectedCase.slug}`}
              className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium text-[#12100E]"
            >
              Enter Hearing
            </Link>
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(239,234,224,0.2)] px-3.5 py-2.5 text-xs font-normal text-[#EFEAE0]"
            >
              <ChevronUp className="h-3.5 w-3.5 text-[#C2A26D]" />
              Camera &amp; Cases (0{CASE_LIST.findIndex((c) => c.slug === selectedSlug) + 1})
            </button>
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
            <div className="font-mono-citation text-[#C2A26D]">
              Selected Archive · Landmark Constitutional Precedents
            </div>
            <h2
              id="editorial-cases-heading"
              className="font-serif-display mt-2 text-3xl font-normal text-[#EFEAE0] sm:text-4xl"
            >
              Constitutional Case Index
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#9A9286]">
            Select any precedent to examine primary filings, walk through its illustrated judicial narrative, and test your oral advocacy before the Bench.
          </p>
        </div>

        {/* Hairline 2x2 Architectural Grid */}
        <div className="mt-px grid grid-cols-1 gap-px border border-t-0 border-[rgba(239,234,224,0.14)] bg-[rgba(239,234,224,0.14)] md:grid-cols-2">
          {CASE_LIST.map((item, idx) => {
            const num = `0${idx + 1}`;
            const isDownloaded = store.profile.offlinePacks.includes(item.slug);
            const rec = store.profile.completedCases[item.slug];
            return (
              <article
                key={item.slug}
                className="flex flex-col justify-between bg-[#12100E] p-6 transition hover:bg-[#1B1815] sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-citation text-[#9A9286]">
                      {num} · {item.year} · {item.citation.split("•")[0].trim()}
                    </span>
                    <span className="font-mono-citation text-[#C2A26D]">
                      {item.articles}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-4 text-2xl font-normal text-[#EFEAE0] sm:text-[28px]">
                    {cleanCaseTitle(item.name)}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#9A9286]">
                    {item.constitutionalBackground}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(239,234,224,0.1)] pt-4">
                  <Link
                    href={`/cases/${item.slug}`}
                    className="text-xs font-medium text-[#EFEAE0] underline-offset-4 transition hover:text-[#C2A26D] hover:underline"
                  >
                    Enter Hearing →
                  </Link>

                  <div className="flex items-center gap-4 text-[11px] text-[#9A9286]">
                    {rec && (
                      <span className="font-mono-citation text-[#C2A26D]">
                        {rec.bestScore}/4 Verified
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => store.toggleOfflinePack(item.slug)}
                      className="font-mono-citation text-[#9A9286] transition hover:text-[#EFEAE0]"
                    >
                      {isDownloaded ? "Cached Offline" : "Save Offline"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ARCHIVAL COLOPHON FOOTER */}
      <footer
        id="archive"
        className="border-t border-[rgba(239,234,224,0.14)] bg-[#12100E] px-4 py-10 sm:px-8"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl space-y-1.5">
            <div className="font-mono-citation text-[#C2A26D]">
              Archival Notice
            </div>
            <p className="text-xs leading-relaxed text-[#9A9286]">
              JurisVerse is a browser-first constitutional simulation. Reconstructed dialogues and scenes are authored for legal education; primary citations reference official Supreme Court Reports.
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
              {store.profile.isGuest ? "Sign In / Profile" : "Switch Account"}
            </button>
            <Link href="/privacy" className="transition hover:text-[#EFEAE0]">
              Privacy &amp; Local Storage
            </Link>
          </div>
        </div>
      </footer>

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
              <span className="font-mono-citation text-[#C2A26D]">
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
                        ? "border-[#C2A26D] bg-[#12100E] text-[#EFEAE0]"
                        : "border-[rgba(239,234,224,0.14)] text-[#9A9286]"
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
                        <span className="font-mono-citation text-[#C2A26D]">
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
