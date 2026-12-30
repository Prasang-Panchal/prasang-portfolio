"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import BulletList from "@/components/ui/BulletList";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader eyebrow="Professional Experience" title="Work" italicWord="History" />

        <div className="relative pl-6 sm:pl-10">
          {/* Background vertical line + GSAP scroll-scrubbed fill */}
          <div className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px bg-black/10" />
          <div className="exp-progress-line absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] -translate-x-[0.5px] bg-zinc-900 origin-top scale-y-0 rounded-full" />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="relative"
              >
                <span
                  className={`absolute -left-[21px] sm:-left-[31px] top-8 w-3 h-3 rounded-full border-2 transition-transform duration-300 ${
                    exp.current
                      ? "bg-emerald-500 border-[#f4f1ea] shadow-[0_0_0_4px_rgba(16,185,129,0.2)]"
                      : "bg-[#f4f1ea] border-zinc-800"
                  }`}
                />

                <LiquidGlassCard tiltIntensity={2.5} className="p-6 sm:p-9">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                    <div className="lg:col-span-4 space-y-2 lg:border-r lg:border-black/[0.08] lg:pr-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-800 border border-emerald-600/20">
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl font-semibold text-zinc-950">{exp.company}</h3>
                      <p className="text-sm font-medium text-zinc-700">{exp.role}</p>

                      <div className="inline-flex items-center gap-1.5 text-xs text-zinc-500 pt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <div className="lg:col-span-8 space-y-5">
                      <BulletList
                        items={exp.highlights}
                        dotClassName="bg-zinc-400"
                        textClassName="text-sm text-zinc-700"
                        className="space-y-2.5"
                      />

                      <div className="pt-4 border-t border-black/[0.08] flex flex-wrap gap-1.5">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-black/[0.04] border border-black/[0.08] text-[11px] font-mono text-zinc-700 hover:bg-zinc-900 hover:text-[#f4f1ea] transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </LiquidGlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
