"use client";

import React, { useEffect, useState } from "react";
import { scrollToElement } from "@/lib/scroll";

const CHAPTERS = [
  { id: "hero", label: "01" },
  { id: "skills", label: "02" },
  { id: "experience", label: "03" },
  { id: "production", label: "04" },
  { id: "projects", label: "05" },
  { id: "credentials", label: "06" },
  { id: "contact", label: "07" },
];

/**
 * Interactive Awwwards perimeter HUD: live IST coordinates clock (bottom-left)
 * and clickable vertical chapter rail (right edge).
 */
export default function PerimeterHud() {
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState("hero");
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };

    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max <= 0 ? 0 : Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))));

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveId("contact");
        return;
      }

      const threshold = window.innerHeight * 0.42;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          setActiveId(CHAPTERS[i].id);
          break;
        }
      }
    };

    updateClock();
    updateScroll();

    const clockTimer = setInterval(updateClock, 30000);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    return () => {
      clearInterval(clockTimer);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-5 left-6 z-40 hidden xl:flex items-center gap-2.5 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
        <span>23.02° N · AHMEDABAD, IN</span>
        {istTime && <span className="text-zinc-400">· {istTime}</span>}
      </div>

      <aside
        aria-label="Section Chapters"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-2.5"
      >
        <span className="text-[10px] font-mono tracking-widest text-zinc-500 tabular-nums mb-1">
          {String(scrollPct).padStart(2, "0")}%
        </span>

        {CHAPTERS.map((ch) => {
          const active = activeId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToElement(ch.id)}
              aria-label={`Jump to section ${ch.label}`}
              className="group flex items-center gap-1.5 cursor-pointer py-0.5"
            >
              <span
                className={`block transition-all duration-300 rounded-full ${
                  active
                    ? "w-2.5 h-2.5 bg-[#EAE4D7] shadow-[0_0_12px_rgba(234,228,215,0.7)]"
                    : "w-1.5 h-1.5 bg-zinc-600 group-hover:bg-zinc-300"
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
