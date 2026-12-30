"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { TechIcon } from "@/components/icons/TechIcons";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-24 px-4 sm:px-8 border-t border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies"
          italicWord="& Tools"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{
                duration: 0.55,
                delay: catIdx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <LiquidGlassCard tiltIntensity={4} className="p-6 sm:p-7 h-full">
                <h3 className="text-base font-semibold text-zinc-950 mb-4">{category.title}</h3>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, itemIdx) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.35,
                        delay: catIdx * 0.04 + itemIdx * 0.03,
                      }}
                      whileHover={{ y: -3, scale: 1.04 }}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-black/[0.08] text-xs sm:text-[13px] text-zinc-800 hover:border-black/30 transition-colors shadow-2xs"
                    >
                      <TechIcon iconKey={item.iconKey} className="w-4 h-4 shrink-0" />
                      <span>{item.name}</span>
                    </motion.div>
                  ))}
                </div>
              </LiquidGlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
