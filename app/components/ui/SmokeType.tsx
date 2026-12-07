"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface SmokeTypeProps {
  text: string;
  id?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  staggerMs?: number;
  durationMs?: number;
  reducedMotion?: boolean;
}

/**
 * Museum Nocturne "Smoke Type":
 * A headline that condenses out of drifting atmospheric haze, letter by letter,
 * settling into crisp parchment ink when scrolled into view.
 */
export function SmokeType({
  text,
  id,
  as: Tag = "h2",
  className = "",
  staggerMs = 34,
  durationMs = 820,
  reducedMotion = false,
}: SmokeTypeProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const [condensed, setCondensed] = useState(false);

  const words = useMemo(() => {
    let globalIndex = 0;
    return text.split(" ").map((word) => {
      const chars = Array.from(word).map((ch) => {
        const idx = globalIndex++;
        // Deterministic organic drift offsets per letter (no Math.random during render)
        const driftX = ((idx * 17) % 15) - 7;
        const driftY = -10 - ((idx * 11) % 10);
        const tilt = ((idx * 7) % 9) - 4;
        return { ch, idx, driftX, driftY, tilt };
      });
      globalIndex++;
      return chars;
    });
  }, [text]);

  useEffect(() => {
    if (reducedMotion) {
      const frame = window.requestAnimationFrame(() => setCondensed(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setCondensed(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCondensed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const setNode = (node: HTMLElement | null) => {
    rootRef.current = node;
  };

  return (
    <Tag
      id={id}
      ref={setNode as never}
      aria-label={text}
      className={`relative overflow-visible ${className}`}
    >
      {/* Subtle drifting smoke veil that dissipates as letters condense */}
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -inset-y-3 rounded-full transition-all duration-[1400ms] ease-out"
          style={{
            background:
              "radial-gradient(60% 70% at 38% 50%, rgba(200, 169, 106, 0.16) 0%, rgba(243, 236, 221, 0.08) 45%, rgba(18, 16, 14, 0) 100%)",
            filter: "blur(18px)",
            opacity: condensed ? 0 : 1,
            transform: condensed
              ? "translateX(24px) scale(1.06)"
              : "translateX(-18px) scale(0.95)",
          }}
        />
      )}

      {/* Letter-by-letter condensation */}
      <span aria-hidden="true" className="relative z-10 inline">
        {words.map((chars, wordIdx) => (
          <span key={wordIdx} className="inline-block whitespace-nowrap">
            {chars.map(({ ch, idx, driftX, driftY, tilt }) => (
              <span
                key={idx}
                className="inline-block will-change-[transform,opacity,filter]"
                style={
                  reducedMotion
                    ? undefined
                    : {
                        opacity: condensed ? 1 : 0,
                        filter: condensed ? "blur(0px)" : "blur(10px)",
                        transform: condensed
                          ? "translate3d(0px, 0px, 0px) rotate(0deg) scale(1)"
                          : `translate3d(${driftX}px, ${driftY}px, 0px) rotate(${tilt}deg) scale(1.22)`,
                        textShadow: condensed
                          ? "0 0 0px rgba(200, 169, 106, 0)"
                          : "0 0 18px rgba(200, 169, 106, 0.55)",
                        transitionProperty: "opacity, filter, transform, text-shadow",
                        transitionDuration: `${durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                        transitionDelay: `${idx * staggerMs}ms`,
                      }
                }
              >
                {ch}
              </span>
            ))}
            {wordIdx < words.length - 1 && "\u00A0"}
          </span>
        ))}
      </span>
    </Tag>
  );
}

