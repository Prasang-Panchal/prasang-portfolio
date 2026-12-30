"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Subtle organic trailing dot that follows the native cursor and expands softly on interactive elements.
 */
export default function CursorTrail() {
  const trailRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced) return;

    const el = trailRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.28, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);
      const interactive = Boolean(
        (e.target as HTMLElement | null)?.closest("a, button, [role='button']")
      );
      setHovering(interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={trailRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[80] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-white mix-blend-difference transition-[width,height,opacity,background-color] duration-200 hidden md:block ${
        !visible
          ? "opacity-0 w-3 h-3"
          : hovering
          ? "opacity-90 w-9 h-9 bg-transparent"
          : "opacity-80 w-3 h-3"
      }`}
    />
  );
}
