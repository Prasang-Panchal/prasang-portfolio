"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PROFILE } from "@/data/portfolio";

/**
 * Minimal Awwwards-style entry curtain with numeric 00->100 counter and smooth clip-path reveal.
 */
export default function PreloaderCurtain() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const curtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(raf);
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });

    tl.to(counter, {
      val: 100,
      duration: 0.72,
      ease: "power2.out",
      onUpdate: () => setProgress(Math.round(counter.val)),
    }).to(curtainRef.current, {
      yPercent: -100,
      duration: 0.72,
      ease: "power4.inOut",
      delay: 0.08,
    });

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-[#070709] flex flex-col justify-between p-6 sm:p-10 select-none"
    >
      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-500">
        <span>{PROFILE.name}</span>
        <span>Portfolio · 3D Experience</span>
      </div>

      <div className="max-w-xl w-full mx-auto space-y-4">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
            Initializing Workspace
          </span>
          <span className="text-4xl sm:text-6xl font-light tracking-tight tabular-nums text-zinc-100">
            {String(progress).padStart(2, "0")}
          </span>
        </div>
        <div className="h-px w-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-300 via-zinc-100 to-zinc-300 transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-600">
        <span>{PROFILE.location}</span>
        <span>Next.js · GSAP · Lenis</span>
      </div>
    </div>
  );
}
