"use client";

import {
  useMotionValue,
  motion,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";
import React, { MouseEvent as ReactMouseEvent, useState } from "react";
import { CanvasRevealEffect } from "@/app/components/ui/canvas-reveal-effect";
import { cn } from "@/lib/utils";

export const CardSpotlight = ({
  children,
  radius = 340,
  color = "#221910",
  colors = [
    [212, 178, 114], // Rich Burnished Brass
    [232, 204, 152], // Warm Parchment Gold
    [166, 128, 64],  // Antique Bronze
  ],
  className,
  ...props
}: {
  radius?: number;
  color?: string;
  colors?: number[][];
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) => {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: ReactMouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const [isHovering, setIsHovering] = useState(false);
  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  const maskImage = useMotionTemplate`
    radial-gradient(
      ${radius}px circle at ${mouseX}px ${mouseY}px,
      white,
      transparent 80%
    )
  `;

  return (
    <div
      className={cn(
        "group/spotlight relative overflow-hidden rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-10 transition duration-200 hover:border-[rgba(200,169,106,0.45)]",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px z-0 rounded-[3px] opacity-0 transition duration-300 group-hover/spotlight:opacity-80"
        style={{
          backgroundColor: color,
          maskImage: prefersReducedMotion ? undefined : maskImage,
          WebkitMaskImage: prefersReducedMotion ? undefined : maskImage,
        }}
      >
        {isHovering && !prefersReducedMotion && (
          <CanvasRevealEffect
            animationSpeed={5}
            containerClassName="bg-transparent absolute inset-0 pointer-events-none"
            colors={colors}
            opacities={[0.2, 0.25, 0.3, 0.4, 0.48, 0.55, 0.65, 0.72, 0.8, 0.88]}
            dotSize={3}
          />
        )}
      </motion.div>
      {children}
    </div>
  );
};

