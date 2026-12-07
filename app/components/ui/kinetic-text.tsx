"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface KineticTextProps {
  text: string;
  id?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  staggerSec?: number;
  reducedMotion?: boolean;
}

export function KineticText({
  text,
  id,
  as: Tag = "h2",
  className,
  staggerSec = 0.028,
  reducedMotion = false,
}: KineticTextProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Only suppress motion after mount so SSR and initial client hydration match identically
  const disableMotion = mounted && Boolean(reducedMotion || prefersReduced);

  const words = useMemo(() => {
    let charCounter = 0;
    return text.split(" ").map((word) => {
      const chars = Array.from(word).map((ch) => ({
        ch,
        index: charCounter++,
      }));
      charCounter++;
      return chars;
    });
  }, [text]);

  return (
    <Tag id={id} aria-label={text} className={cn("relative", className)}>
      <span ref={ref} aria-hidden="true" className="inline-block [perspective:600px]">
        {words.map((chars, wordIdx) => (
          <span key={wordIdx} className="inline-block whitespace-nowrap">
            {chars.map(({ ch, index }) => (
              <motion.span
                key={index}
                className="inline-block origin-bottom will-change-transform"
                initial={{
                  opacity: 0,
                  y: 26,
                  rotateX: -55,
                  skewX: -8,
                  scale: 0.92,
                }}
                animate={
                  disableMotion || inView
                    ? {
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                        skewX: 0,
                        scale: 1,
                      }
                    : undefined
                }
                whileHover={
                  disableMotion
                    ? undefined
                    : {
                        y: -5,
                        scale: 1.08,
                        transition: { type: "spring", stiffness: 360, damping: 18 },
                      }
                }
                transition={
                  disableMotion
                    ? { duration: 0 }
                    : {
                        type: "spring",
                        stiffness: 220,
                        damping: 20,
                        mass: 0.85,
                        delay: index * staggerSec,
                      }
                }
              >
                {ch}
              </motion.span>
            ))}
            {wordIdx < words.length - 1 && "\u00A0"}
          </span>
        ))}
      </span>
    </Tag>
  );
}
