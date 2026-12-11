import React from "react";
import { MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import BulletList from "@/components/ui/BulletList";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Professional Experience"
          title="Work History"
          className="mb-12"
        />

        <div className="relative pl-6 sm:pl-10">
          <div className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px bg-white/10" />
          <div className="timeline-beam absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-amber-300 via-zinc-200 to-zinc-500 origin-top scale-y-0 rounded-full" />

          <div className="space-y-6">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="relative reveal-card">
                <span
                  className={`absolute -left-[21px] sm:-left-[31px] top-7 w-3 h-3 rounded-full border-2 ${
                    exp.current
                      ? "bg-amber-300 border-amber-100"
                      : "bg-zinc-900 border-zinc-400"
                  }`}
                />

                <LiquidGlassCard className="p-6 sm:p-7">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pb-4 border-b border-white/[0.08]">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl font-semibold text-zinc-100">{exp.role}</h3>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-400/15 text-amber-200 border border-amber-300/25">
                            Current
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-300">
                        <span className="font-medium text-zinc-100">{exp.company}</span>
                        <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs font-mono text-zinc-400 shrink-0">
                      {exp.period}
                    </div>
                  </div>

                  <BulletList items={exp.highlights} className="mt-4 space-y-2.5" />

                  <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </LiquidGlassCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
