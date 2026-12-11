import React from "react";
import { ArrowUpRight, Globe, Layers } from "lucide-react";
import { PRODUCTION_PRODUCT, PRODUCTION_WEBSITES } from "@/data/portfolio";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import BulletList from "@/components/ui/BulletList";

export default function ProductionWorkSection() {
  return (
    <section id="production" className="relative py-20 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto space-y-12">
        <SectionHeader
          eyebrow="Live Deployments"
          title="Production Websites & Product"
          description="Live commercial websites and a full-stack SaaS web application engineered from scratch and running in production."
          className="mb-0"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCTION_WEBSITES.map((site) => (
            <LiquidGlassCard
              key={site.id}
              className="reveal-card p-6 sm:p-7 flex flex-col justify-between h-full"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400">
                      <span className={`w-2 h-2 rounded-full ${site.accentDot}`} />
                      <span>{site.category}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-zinc-100">
                      {site.name}
                    </h3>
                  </div>

                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-zinc-200 hover:bg-zinc-100 hover:text-zinc-950 transition-colors shrink-0"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>{site.domain}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">{site.description}</p>

                <BulletList
                  items={site.highlights}
                  textClassName="text-xs sm:text-sm text-zinc-400"
                  className="space-y-2 pt-1"
                />
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                {site.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </LiquidGlassCard>
          ))}
        </div>

        <LiquidGlassCard className="reveal-card p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-mono text-zinc-300">
                <Layers className="w-3.5 h-3.5 text-violet-400" />
                <span>{PRODUCTION_PRODUCT.badge}</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-zinc-100">
                  {PRODUCTION_PRODUCT.name}
                </h3>
                <p className="text-sm font-medium text-zinc-300 mt-1">
                  {PRODUCTION_PRODUCT.tagline}
                </p>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed">
                {PRODUCTION_PRODUCT.description}
              </p>

              <div className="pt-2">
                <a
                  href={PRODUCTION_PRODUCT.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-zinc-100 text-zinc-950 hover:bg-white transition-colors"
                >
                  <span>Open {PRODUCTION_PRODUCT.domain}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 lg:border-l lg:border-white/[0.08] lg:pl-8">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                Product Architecture &amp; Responsibilities
              </div>

              <BulletList
                items={PRODUCTION_PRODUCT.highlights}
                dotClassName="bg-violet-400"
                className="space-y-3"
              />

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-2">
                {PRODUCTION_PRODUCT.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </LiquidGlassCard>
      </div>
    </section>
  );
}
