"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Concentric Awwwards reticle cursor with smooth GSAP quickTo inertia and hover morphing.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest(
        "a, button, [data-cursor]"
      ) as HTMLElement | null;

      if (target) {
        const custom = target.getAttribute("data-cursor");
        setLabel(custom || "•");
      } else {
        setLabel("");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const isExpanded = Boolean(label);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-100 mix-blend-difference transition-opacity duration-200 hidden md:block ${
          visible && !isExpanded ? "opacity-100 w-2 h-2" : "opacity-0 w-2 h-2"
        }`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,opacity,background-color,border-color] duration-200 hidden md:flex items-center justify-center ${
          !visible
            ? "opacity-0 w-8 h-8"
            : isExpanded && label !== "•"
            ? "opacity-100 w-16 h-16 bg-zinc-100/95 border-zinc-100 text-zinc-950 shadow-xl"
            : isExpanded
            ? "opacity-100 w-11 h-11 border-amber-300/70 bg-amber-300/10"
            : "opacity-80 w-8 h-8 border-white/30"
        }`}
      >
        {isExpanded && label !== "•" && (
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
