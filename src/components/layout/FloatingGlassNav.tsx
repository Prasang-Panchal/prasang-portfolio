"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { scrollToElement } from "@/lib/scroll";
import Magnetic from "@/components/ui/Magnetic";

const NAV_ITEMS = [
  { id: "hero", label: "Overview" },
  { id: "production", label: "Live Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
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
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <Magnetic strength={0.2}>
          <button
            type="button"
            onClick={() => handleNavigate("hero")}
            className="paper-glass rounded-full px-4 py-2 text-sm font-semibold tracking-tight text-zinc-900 hover:bg-white transition-colors cursor-pointer"
          >
            {PROFILE.name}
          </button>
        </Magnetic>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-0.5 rounded-full p-1 paper-glass"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive ? "text-[#f4f1ea]" : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-zinc-900"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic strength={0.22}>
            <a
              href={`mailto:${PROFILE.email}`}
              className="group hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium bg-zinc-900 text-[#f4f1ea] hover:bg-zinc-800 transition-colors shadow-lg"
            >
              <span>Get in touch</span>
              <span className="arrow-swap-wrap w-3.5 h-3.5">
                <ArrowUpRight className="arrow-swap-primary w-3.5 h-3.5" />
                <ArrowUpRight className="arrow-swap-secondary w-3.5 h-3.5" />
              </span>
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="lg:hidden paper-glass rounded-full p-2.5 text-zinc-900 cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden mt-3 max-w-7xl mx-auto paper-glass rounded-2xl p-2 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeId === item.id
                  ? "bg-zinc-900 text-[#f4f1ea]"
                  : "text-zinc-700 hover:bg-black/5"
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
