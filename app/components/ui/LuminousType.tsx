"use client";

import { useEffect, useRef, type CSSProperties } from "react";

interface LuminousTypeProps {
  text: string;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  dimColor?: string;
  litColor?: string;
  glowColor?: string;
  spotlightRadius?: number;
  speed?: number;
  reducedMotion?: boolean;
}

/**
 * Museum Nocturne "Luminous Type":
 * A smooth, 60fps drifting radial spotlight across dimmed serif display typography,
 * interactively tracking pointer hover and sweeping cleanly across new titles on selection.
 */
export function LuminousType({
  text,
  as: Tag = "h1",
  className = "",
  dimColor = "rgba(243, 236, 221, 0.44)",
  litColor = "#F3ECDD",
  glowColor = "rgba(200, 169, 106, 0.34)",
  spotlightRadius = 210,
  speed = 0.55,
  reducedMotion = false,
}: LuminousTypeProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const pointerActiveRef = useRef(false);
  const pointerXRef = useRef(50);
  const pointerYRef = useRef(50);
  const currentXRef = useRef(18);
  const currentYRef = useRef(48);
  const phaseRef = useRef(-Math.PI / 2);

  // Re-trigger subtle reveal & sweep from the left whenever the selected case title changes
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      reducedMotion ||
      (typeof window !== "undefined" &&
        Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches));

    phaseRef.current = -Math.PI / 2;
    currentXRef.current = 12;
    currentYRef.current = 50;
    el.style.setProperty("--lt-x", prefersReduced ? "50%" : "12%");
    el.style.setProperty("--lt-y", "50%");

    if (prefersReduced) return;

    const anim = el.animate(
      [
        { opacity: 0.22, transform: "translateY(6px)", filter: "blur(3px)" },
        { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" },
      ],
      {
        duration: 420,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      }
    );

    return () => anim.cancel();
  }, [text, reducedMotion]);

  // Continuous 60fps DOM CSS-variable spotlight drift (zero React re-renders per frame)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      reducedMotion ||
      (typeof window !== "undefined" &&
        Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches));

    if (prefersReduced) {
      el.style.setProperty("--lt-x", "50%");
      el.style.setProperty("--lt-y", "50%");
      return;
    }

    let rafId = 0;
    let lastNow = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      phaseRef.current += dt * speed;

      const targetX = pointerActiveRef.current
        ? pointerXRef.current
        : 50 + Math.sin(phaseRef.current) * 40;
      const targetY = pointerActiveRef.current
        ? pointerYRef.current
        : 50 + Math.sin(phaseRef.current * 1.65 + 0.7) * 18;

      const lerpFactor = 1 - Math.exp(-dt * (pointerActiveRef.current ? 10 : 4.5));
      currentXRef.current += (targetX - currentXRef.current) * lerpFactor;
      currentYRef.current += (targetY - currentYRef.current) * lerpFactor;

      el.style.setProperty("--lt-x", `${currentXRef.current.toFixed(2)}%`);
      el.style.setProperty("--lt-y", `${currentYRef.current.toFixed(2)}%`);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [speed, reducedMotion]);

  const maskGradient = reducedMotion
    ? "none"
    : `radial-gradient(${spotlightRadius}px ${Math.round(
        spotlightRadius * 0.72
      )}px at var(--lt-x, 50%) var(--lt-y, 50%), rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 38%, rgba(0,0,0,0.32) 68%, rgba(0,0,0,0) 100%)`;

  const setNode = (node: HTMLElement | null) => {
    containerRef.current = node;
  };

  return (
    <Tag
      ref={setNode as never}
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const rect = e.currentTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointerActiveRef.current = true;
        pointerXRef.current = Math.max(
          0,
          Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)
        );
        pointerYRef.current = Math.max(
          0,
          Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)
        );
      }}
      onPointerLeave={() => {
        pointerActiveRef.current = false;
      }}
      className={`relative block ${className}`}
      style={
        {
          "--lt-x": "18%",
          "--lt-y": "48%",
        } as CSSProperties
      }
    >
      {/* Dimmed accessible base layer */}
      <span
        className="block"
        style={{ color: reducedMotion ? litColor : dimColor }}
      >
        {text}
      </span>

      {/* Illuminated drifting spotlight layer */}
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block select-none"
          style={{
            color: litColor,
            textShadow: `0 0 26px ${glowColor}`,
            WebkitMaskImage: maskGradient,
            maskImage: maskGradient,
          }}
        >
          {text}
        </span>
      )}
    </Tag>
  );
}

