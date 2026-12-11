import React from "react";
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
    <section id="projects" className="relative py-20 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader eyebrow="Personal Projects" title="Selected Projects" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <LiquidGlassCard
              key={project.id}
              className="reveal-card p-6 sm:p-7 flex flex-col justify-between h-full"
            >
              <div className="space-y-4">
                <div>
                  <span className="inline-block text-[11px] font-mono text-zinc-400 mb-1.5">
                    {project.badge}
                  </span>
                  <h3 className="text-2xl font-semibold text-zinc-100">{project.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">{project.subtitle}</p>
                </div>

                <BulletList items={project.highlights} className="space-y-2.5 pt-1" />
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08] flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs text-zinc-200"
                  >
                    <TechIcon iconKey={STACK_ICON_MAP[tech] ?? "code"} className="w-3.5 h-3.5" />
                    {tech}
                  </span>
                ))}
              </div>
            </LiquidGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
