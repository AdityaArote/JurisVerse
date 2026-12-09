"use client";

import { useCallback, useEffect, useState } from "react";
import type { SupportedLanguage } from "@/app/types/case";

const VOICE_LANG_MAP: Record<SupportedLanguage, string> = {
  en: "en-IN",
  hi: "hi-IN",
  mr: "mr-IN",
};

export function useNarration() {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const isSupported =
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      typeof SpeechSynthesisUtterance !== "undefined";
    const frame = window.requestAnimationFrame(() => setSupported(isSupported));
    return () => {
      window.cancelAnimationFrame(frame);
      if (isSupported) window.speechSynthesis.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  const speak = useCallback(
    (text: string, id: string, language: SupportedLanguage = "en") => {
      if (!supported) return;
      const ss = window.speechSynthesis;
      if (speakingId === id && (ss.speaking || ss.pending)) {
        ss.cancel();
        setSpeakingId(null);
        return;
      }
      ss.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = ss.getVoices();
      const targetLang = VOICE_LANG_MAP[language];
      const prefix = targetLang.split("-")[0];
      const preferred =
        voices.find((v) => v.lang === targetLang) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (preferred) {
        utterance.voice = preferred;
        utterance.lang = preferred.lang;
      } else {
        utterance.lang = targetLang;
      }
      utterance.rate = 0.96;
      utterance.onstart = () => setSpeakingId(id);
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      if (ss.resume) ss.resume();
      ss.speak(utterance);
    },
    [speakingId, supported]
  );

  return { speakingId, supported, speak, stop };
}

