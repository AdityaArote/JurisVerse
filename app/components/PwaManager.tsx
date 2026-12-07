"use client";

import { useEffect, useState } from "react";
import { Download, Share, Smartphone, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "jurisverse_pwa_dismissed_v1";

export function PwaManager() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIosInstallHint, setIsIosInstallHint] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      if (process.env.NODE_ENV !== "production") {
        // Prevent stale dev chunk caching that causes SSR/client hydration mismatches
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => Promise.all(regs.map((r) => r.unregister())))
          .catch(() => undefined);
        if ("caches" in window) {
          window.caches
            .keys()
            .then((keys) =>
              Promise.all(
                keys
                  .filter((k) => k.startsWith("jurisverse-pwa-"))
                  .map((k) => window.caches.delete(k))
              )
            )
            .catch(() => undefined);
        }
      } else {
        navigator.serviceWorker
          .register("/sw.js", { scope: "/", updateViaCache: "none" })
          .catch(() => {
            // Ignore registration error in unsupported contexts
          });
      }
    }

    const wasDismissed = window.localStorage.getItem(DISMISS_KEY) === "1";
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in window.navigator &&
        (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true);

    if (isStandalone || wasDismissed) return;

    const ua = window.navigator.userAgent;
    const isIos =
      /iPad|iPhone|iPod/.test(ua) &&
      !(window as Window & { MSStream?: unknown }).MSStream;
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);

    if (isIos && isSafari) {
      const frame = window.requestAnimationFrame(() => {
        setIsIosInstallHint(true);
        setDismissed(false);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setDismissed(false);
    };

    const onInstalled = () => {
      setDeferredPrompt(null);
      setDismissed(true);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const dismiss = () => {
    window.localStorage.setItem(DISMISS_KEY, "1");
    setDismissed(true);
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setDeferredPrompt(null);
      setDismissed(true);
    }
  };

  if (dismissed || (!deferredPrompt && !isIosInstallHint)) return null;

  return (
    <aside
      aria-label="Install JurisVerse mobile app"
      className="fixed inset-x-3 top-[74px] z-50 mx-auto max-w-sm rounded-[4px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815]/95 p-3.5 text-[#EFEAE0] shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:top-[76px]"
      style={{ marginTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-[rgba(194,162,109,0.4)] bg-[#12100E] text-[#C2A26D]">
          <Smartphone className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-mono-citation text-[#C2A26D]">
            Offline Edition
          </div>
          {deferredPrompt ? (
            <p className="mt-1 text-xs leading-relaxed text-[#9A9286]">
              Install JurisVerse on your device for full-screen standalone access and offline chambers.
            </p>
          ) : (
            <p className="mt-1 flex flex-wrap items-center gap-1 text-xs leading-relaxed text-[#9A9286]">
              <span>Tap</span>
              <Share className="inline h-3.5 w-3.5 text-[#C2A26D]" />
              <span>
                Share then <strong className="font-medium text-[#EFEAE0]">Add to Home Screen</strong> for app mode.
              </span>
            </p>
          )}
          {deferredPrompt && (
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={handleInstall}
                className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#EFEAE0] px-3 py-1.5 text-xs font-medium text-[#12100E] transition hover:bg-[#e4ded2]"
              >
                <Download className="h-3.5 w-3.5" />
                Install App
              </button>
              <button
                type="button"
                onClick={dismiss}
                className="text-xs font-normal text-[#9A9286] transition hover:text-[#EFEAE0]"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close install prompt"
          className="rounded-[2px] p-1 text-[#9A9286] transition hover:bg-white/5 hover:text-[#EFEAE0]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}

