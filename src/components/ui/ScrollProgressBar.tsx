"use client";

import React, { useEffect, useState } from "react";

/**
 * Thin top scroll progress indicator driven smoothly by Lenis/window scroll.
 */
export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 h-[2.5px] z-[60] bg-transparent"
    >
      <div
        className="h-full origin-left bg-zinc-900 transition-transform duration-75 will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
