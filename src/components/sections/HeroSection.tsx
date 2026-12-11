"use client";

import React from "react";
import { Check, Copy, Download, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import AnimatedAppleDesk from "@/components/hero/AnimatedAppleDesk";

export default function HeroSection() {
  const { copiedKey, copy } = useCopyToClipboard<"email" | "phone">();

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 lg:pt-32 lg:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2 text-xs text-zinc-400">
            <MapPin className="w-3.5 h-3.5 text-amber-300/80" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="hero-stagger space-y-2.5">
            <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-semibold tracking-tight leading-[1.05] text-zinc-100">
              {PROFILE.name}
            </h1>
            <p className="text-lg sm:text-xl font-medium text-zinc-300">
              {PROFILE.roleLine}
            </p>
          </div>

          <div className="hero-stagger flex flex-wrap items-center gap-2 text-xs text-zinc-300">
            <button
              type="button"
              onClick={() => copy(PROFILE.phone, "phone")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-white/25 hover:text-white transition-colors cursor-pointer"
              title="Copy phone number"
            >
              <Phone className="w-3.5 h-3.5 text-zinc-400" />
              <span>{PROFILE.phone}</span>
              {copiedKey === "phone" ? (
                <Check className="w-3 h-3 text-emerald-400" />
              ) : (
                <Copy className="w-3 h-3 text-zinc-500" />
              )}
            </button>

            <button
              type="button"
              onClick={() => copy(PROFILE.email, "email")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-white/25 hover:text-white transition-colors cursor-pointer"
              title="Copy email address"
            >
              <Mail className="w-3.5 h-3.5 text-zinc-400" />
              <span>{PROFILE.email}</span>
              {copiedKey === "email" ? (
                <Check className="w-3 h-3 text-emerald-400" />
              ) : (
                <Copy className="w-3 h-3 text-zinc-500" />
              )}
            </button>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-white/25 hover:text-white transition-colors"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3 text-zinc-400" />
            </a>
          </div>

          <div className="hero-stagger pt-1">
            <p className="text-sm sm:text-[15px] text-zinc-300/90 leading-relaxed">
              {PROFILE.summary}
            </p>
          </div>

          <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/Prasang_Panchal_CV.pdf"
              download="Prasang_Panchal_CV.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-zinc-100 text-zinc-950 hover:bg-white transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="liquid-glass-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-zinc-100 hover:border-white/25 transition-colors"
            >
              <Mail className="w-4 h-4 text-zinc-400" />
              <span>Get in Touch</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 hero-desk-reveal">
          <AnimatedAppleDesk />
        </div>
      </div>
    </section>
  );
}
