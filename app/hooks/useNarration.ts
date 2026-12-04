"use client";

import { useCallback, useEffect, useState } from "react";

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
    (text: string, id: string) => {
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
      const preferred =
        voices.find((v) => v.lang === "en-IN") ||
        voices.find((v) => /^en/i.test(v.lang));
      if (preferred) {
        utterance.voice = preferred;
        utterance.lang = preferred.lang;
      } else {
        utterance.lang = "en-IN";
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

