"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { scrollToElement } from "@/lib/scroll";

const NAV_ITEMS = [
  { id: "hero", label: "Overview" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "production", label: "Live Work" },
  { id: "projects", label: "Projects" },
  { id: "credentials", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function FloatingGlassNav() {
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      const threshold = window.innerHeight * 0.42;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    scrollToElement(id);
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => handleNavigate("hero")}
          className="liquid-glass-pill rounded-full px-4 py-2 flex items-center gap-2 cursor-pointer hover:border-white/25 transition-colors"
        >
          <span className="text-sm font-semibold tracking-tight text-zinc-100">
            {PROFILE.name}
          </span>
        </button>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-0.5 rounded-full p-1 liquid-glass-pill"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive ? "text-zinc-950" : "text-zinc-300 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-zinc-100"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${PROFILE.email}`}
            className="hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium bg-zinc-100 text-zinc-950 hover:bg-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="md:hidden liquid-glass-pill rounded-full p-2.5 text-zinc-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden mt-3 max-w-7xl mx-auto liquid-glass rounded-2xl p-2 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeId === item.id
                  ? "bg-white/15 text-white"
                  : "text-zinc-300 hover:bg-white/5"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
