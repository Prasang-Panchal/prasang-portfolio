import React from "react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { TechIcon } from "@/components/icons/TechIcons";

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader eyebrow="Technical Skills" title="Technologies & Tools" />

        <div className="reveal-card grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILL_CATEGORIES.map((category) => (
            <LiquidGlassCard key={category.id} className="p-6 h-full">
              <h3 className="text-base font-semibold text-zinc-100 mb-4">{category.title}</h3>

              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs sm:text-[13px] text-zinc-200 hover:border-white/20 transition-colors"
                  >
                    <TechIcon iconKey={item.iconKey} className="w-4 h-4 shrink-0" />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </LiquidGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
