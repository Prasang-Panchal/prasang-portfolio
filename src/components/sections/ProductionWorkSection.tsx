"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Layers } from "lucide-react";
import { PRODUCTION_PRODUCT, PRODUCTION_WEBSITES } from "@/data/portfolio";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import BulletList from "@/components/ui/BulletList";
import Magnetic from "@/components/ui/Magnetic";

export default function ProductionWorkSection() {
  return (
    <section
      id="production"
      className="relative mx-2 sm:mx-5 rounded-[32px] sm:rounded-[44px] bg-[#111214] text-[#f4f1ea] py-20 sm:py-28 px-4 sm:px-10 shadow-2xl overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        <div className="reveal-section flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-2">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
              Live Deployments
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Production Websites{" "}
              <span className="font-editorial font-normal text-zinc-300">&amp; Product</span>
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            Live commercial websites and a full-stack SaaS web application built from scratch
            and running in production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCTION_WEBSITES.map((site, idx) => (
            <motion.div
              key={site.id}
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="h-full"
            >
              <LiquidGlassCard
                variant="dark"
                tiltIntensity={5.5}
                className="p-6 sm:p-8 flex flex-col justify-between h-full"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
                        <span className="relative flex h-2 w-2">
                          <span
                            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${site.accentDot}`}
                          />
                          <span
                            className={`relative inline-flex rounded-full h-2 w-2 ${site.accentDot}`}
                          />
                        </span>
                        <span>{site.category}</span>
                      </div>
                      <h3 className="text-2xl font-semibold text-white">{site.name}</h3>
                    </div>

                    <Magnetic strength={0.2}>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-zinc-100 hover:bg-white hover:text-zinc-950 transition-colors shrink-0"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>{site.domain}</span>
                        <span className="arrow-swap-wrap w-3.5 h-3.5">
                          <ArrowUpRight className="arrow-swap-primary w-3.5 h-3.5" />
                          <ArrowUpRight className="arrow-swap-secondary w-3.5 h-3.5" />
                        </span>
                      </a>
                    </Magnetic>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed">{site.description}</p>

                  <BulletList
                    items={site.highlights}
                    dotClassName="bg-zinc-500"
                    textClassName="text-xs sm:text-sm text-zinc-400"
                    className="space-y-2 pt-1"
                  />
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                  {site.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </LiquidGlassCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <LiquidGlassCard variant="dark" tiltIntensity={3.5} className="p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/12 text-xs text-zinc-300">
                  <Layers className="w-3.5 h-3.5 text-violet-400" />
                  <span>{PRODUCTION_PRODUCT.badge}</span>
                </div>

                <div>
                  <h3 className="text-3xl font-semibold text-white">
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
                  <Magnetic strength={0.22}>
                    <a
                      href={PRODUCTION_PRODUCT.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-[#f4f1ea] text-zinc-950 hover:bg-white transition-colors"
                    >
                      <span>Open {PRODUCTION_PRODUCT.domain}</span>
                      <span className="arrow-swap-wrap w-4 h-4">
                        <ArrowUpRight className="arrow-swap-primary w-4 h-4" />
                        <ArrowUpRight className="arrow-swap-secondary w-4 h-4" />
                      </span>
                    </a>
                  </Magnetic>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5 lg:border-l lg:border-white/10 lg:pl-8">
                <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Product Architecture &amp; Responsibilities
                </div>

                <BulletList
                  items={PRODUCTION_PRODUCT.highlights}
                  dotClassName="bg-violet-400"
                  textClassName="text-sm text-zinc-300"
                  className="space-y-3"
                />

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
                  {PRODUCTION_PRODUCT.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </LiquidGlassCard>
        </motion.div>
      </div>
    </section>
  );
}
