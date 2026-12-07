"use client";

import React from "react";
import { motion, useReducedMotion, type MotionProps } from "motion/react";
import { cn } from "@/lib/utils";

const animationProps: MotionProps = {
  initial: { "--x": "100%", scale: 0.8 } as MotionProps["initial"],
  animate: { "--x": "-100%", scale: 1 } as MotionProps["animate"],
  whileTap: { scale: 0.95 },
  transition: {
    repeat: Infinity,
    repeatType: "loop",
    repeatDelay: 1,
    type: "spring",
    stiffness: 20,
    damping: 15,
    mass: 2,
    scale: {
      type: "spring",
      stiffness: 200,
      damping: 5,
      mass: 0.5,
    },
  },
};

export interface ShinyButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof MotionProps>,
    MotionProps {
  children: React.ReactNode;
  className?: string;
}

export const ShinyButton = React.forwardRef<HTMLButtonElement, ShinyButtonProps>(
  ({ children, className, ...props }, ref) => {
    const prefersReducedMotion = useReducedMotion();

    return (
      <motion.button
        ref={ref}
        className={cn(
          "relative cursor-pointer rounded-lg border border-[rgba(239,234,224,0.22)] bg-[#1B1815]/90 px-6 py-2 font-medium backdrop-blur-xl transition-shadow duration-300 ease-in-out hover:border-[rgba(200,169,106,0.55)] hover:shadow-[0_0_20px_rgba(200,169,106,0.18)]",
          className
        )}
        {...(prefersReducedMotion ? { whileTap: { scale: 0.97 } } : animationProps)}
        {...props}
        style={
          {
            "--primary": "#C8A96A",
            ...props.style,
          } as React.CSSProperties
        }
      >
        <span
          className="relative flex size-full items-center justify-center gap-1.5 text-sm uppercase tracking-wide text-[#F3ECDD]"
          style={
            prefersReducedMotion
              ? undefined
              : {
                  maskImage:
                    "linear-gradient(-75deg,var(--primary) calc(var(--x) + 20%),transparent calc(var(--x) + 30%),var(--primary) calc(var(--x) + 100%))",
                  WebkitMaskImage:
                    "linear-gradient(-75deg,var(--primary) calc(var(--x) + 20%),transparent calc(var(--x) + 30%),var(--primary) calc(var(--x) + 100%))",
                }
          }
        >
          {children}
        </span>
        {!prefersReducedMotion && (
          <span
            style={{
              mask: "linear-gradient(rgb(0,0,0), rgb(0,0,0)) content-box exclude,linear-gradient(rgb(0,0,0), rgb(0,0,0))",
              WebkitMask:
                "linear-gradient(rgb(0,0,0), rgb(0,0,0)) content-box xor,linear-gradient(rgb(0,0,0), rgb(0,0,0))",
              maskComposite: "exclude",
            }}
            className="pointer-events-none absolute inset-0 z-10 block rounded-[inherit] bg-[linear-gradient(-75deg,rgba(200,169,106,0.14)_calc(var(--x)+20%),rgba(239,234,224,0.65)_calc(var(--x)+25%),rgba(200,169,106,0.14)_calc(var(--x)+100%))] p-px"
          />
        )}
      </motion.button>
    );
  }
);

ShinyButton.displayName = "ShinyButton";

