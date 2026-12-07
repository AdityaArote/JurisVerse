"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { PillNav, type PillNavItem } from "./ui/PillNav";

interface JurisVerseNavProps {
  items: PillNavItem[];
  activeHref: string;
  onItemClick?: (
    item: PillNavItem,
    index: number,
    event: MouseEvent<HTMLElement>
  ) => void;
  className?: string;
}

/**
 * Shared Museum Nocturne navigation capsule wrapping Courtroom, Cases, and Archive
 * with Next.js client routing and spring-physics gliding pill highlight.
 */
export function JurisVerseNav({
  items,
  activeHref,
  onItemClick,
  className = "",
}: JurisVerseNavProps) {
  return (
    <PillNav
      items={items}
      activeHref={activeHref}
      onItemClick={onItemClick}
      linkComponent={Link}
      theme="nocturne"
      layout="joined"
      itemStyle="plain"
      hoverEffect="glide"
      indicator="pill"
      surface="glass"
      size="sm"
      bounce={0.22}
      stretch={0.38}
      intro={false}
      collapse="never"
      ariaLabel="Primary navigation"
      className={className}
    />
  );
}

