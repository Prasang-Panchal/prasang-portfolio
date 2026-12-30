"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/portfolio";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import BulletList from "@/components/ui/BulletList";
import { TechIcon } from "@/components/icons/TechIcons";

const STACK_ICON_MAP: Record<string, string> = {
  "React.js": "react",
  "Node.js": "nodejs",
  "Express.js": "express",
  MongoDB: "mongodb",
  Stripe: "stripe",
  "Tailwind CSS": "tailwind",
};

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-24 px-4 sm:px-8 border-t border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Personal Projects"
          title="Selected"
          italicWord="Projects"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <LiquidGlassCard
                tiltIntensity={4}
                className="p-6 sm:p-8 flex flex-col justify-between h-full"
              >
                <div className="space-y-4">
                  <div>
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                      {project.badge}
                    </span>
                    <h3 className="text-2xl font-semibold text-zinc-950">{project.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1">{project.subtitle}</p>
                  </div>

                  <BulletList
                    items={project.highlights}
                    dotClassName="bg-zinc-400"
                    textClassName="text-sm text-zinc-700"
                    className="space-y-2.5 pt-1"
                  />
                </div>

                <div className="mt-6 pt-4 border-t border-black/[0.08] flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-black/[0.08] text-xs text-zinc-800 hover:-translate-y-0.5 transition-transform"
                    >
                      <TechIcon iconKey={STACK_ICON_MAP[tech] ?? "code"} className="w-3.5 h-3.5" />
                      {tech}
                    </span>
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
