"use client";

import React from "react";
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import AnimatedAppleDesk from "@/components/hero/AnimatedAppleDesk";
import Magnetic from "@/components/ui/Magnetic";

export default function HeroSection() {
  const { copiedKey, copy } = useCopyToClipboard<"email" | "phone">();

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 px-4 sm:px-8 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2 text-xs font-medium text-zinc-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="space-y-2.5">
            <div className="overflow-hidden">
              <h1 className="hero-mask-line text-5xl sm:text-6xl xl:text-[64px] font-semibold tracking-[-0.03em] leading-[1.02] text-zinc-950">
                {PROFILE.firstName}{" "}
                <span className="font-editorial font-normal">{PROFILE.lastName}</span>
              </h1>
            </div>

            <p className="text-base sm:text-lg font-medium text-zinc-600 pt-1">
              {PROFILE.roleLine}
            </p>
          </div>

          <div className="hero-stagger flex flex-wrap items-center gap-2 text-xs text-zinc-700">
            <button
              type="button"
              onClick={() => copy(PROFILE.phone, "phone")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/75 border border-black/10 hover:border-black/30 hover:bg-white hover:-translate-y-0.5 transition-all cursor-pointer"
              title="Copy phone number"
            >
              <Phone className="w-3 h-3 text-zinc-500" />
              <span>{PROFILE.phone}</span>
              {copiedKey === "phone" ? (
                <Check className="w-3 h-3 text-emerald-600" />
              ) : (
                <Copy className="w-3 h-3 text-zinc-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => copy(PROFILE.email, "email")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/75 border border-black/10 hover:border-black/30 hover:bg-white hover:-translate-y-0.5 transition-all cursor-pointer"
              title="Copy email address"
            >
              <Mail className="w-3 h-3 text-zinc-500" />
              <span>{PROFILE.email}</span>
              {copiedKey === "email" ? (
                <Check className="w-3 h-3 text-emerald-600" />
              ) : (
                <Copy className="w-3 h-3 text-zinc-400" />
              )}
            </button>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/75 border border-black/10 hover:border-black/30 hover:bg-white hover:-translate-y-0.5 transition-all"
            >
              <span>LinkedIn</span>
              <span className="arrow-swap-wrap w-3 h-3">
                <ArrowUpRight className="arrow-swap-primary w-3 h-3 text-zinc-500" />
                <ArrowUpRight className="arrow-swap-secondary w-3 h-3 text-zinc-900" />
              </span>
            </a>
          </div>

          <div className="hero-stagger pt-1">
            <p className="text-sm sm:text-[15px] text-zinc-700 leading-relaxed">
              {PROFILE.summary}
            </p>
          </div>

          <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
            <Magnetic strength={0.24}>
              <a
                href="/Prasang_Panchal_CV.pdf"
                download="Prasang_Panchal_CV.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-zinc-950 text-[#f4f1ea] hover:bg-zinc-800 hover:scale-[1.03] active:scale-[0.98] transition-all shadow-xl cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </Magnetic>

            <Magnetic strength={0.24}>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-white/85 border border-black/12 text-zinc-900 hover:bg-white hover:border-black/30 hover:scale-[1.03] active:scale-[0.98] transition-all"
              >
                <span>Get in Touch</span>
                <span className="arrow-swap-wrap w-4 h-4">
                  <ArrowUpRight className="arrow-swap-primary w-4 h-4" />
                  <ArrowUpRight className="arrow-swap-secondary w-4 h-4" />
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="lg:col-span-7 hero-desk-reveal">
          <div className="hero-float-idle">
            <AnimatedAppleDesk />
          </div>
        </div>
      </div>
    </section>
  );
}
