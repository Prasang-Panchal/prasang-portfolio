"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, Award, Check, Copy, ExternalLink, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, PROFILE } from "@/data/portfolio";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { scrollToTop } from "@/lib/scroll";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { TechIcon } from "@/components/icons/TechIcons";

export default function CredentialsAndContactSection() {
  const { copiedKey, copy } = useCopyToClipboard<"email" | "phone">();
  const [year, setYear] = useState<number>(() => new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <>
      <section id="credentials" className="relative py-20 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow="Background" title="Education & Certifications" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <LiquidGlassCard className="reveal-card lg:col-span-6 p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-zinc-200" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    Education
                  </span>
                </div>
                <span className="text-xs font-mono text-zinc-400">{EDUCATION.period}</span>
              </div>

              <div className="mt-5 space-y-1.5">
                <h3 className="text-xl font-semibold text-zinc-100">{EDUCATION.degree}</h3>
                <p className="text-sm text-zinc-300">{EDUCATION.institution}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-xs text-zinc-400">Result</span>
                <span className="text-xs font-mono font-medium text-zinc-200">
                  {EDUCATION.score}
                </span>
              </div>
            </LiquidGlassCard>

            <LiquidGlassCard className="reveal-card lg:col-span-6 p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center">
                  <Award className="w-5 h-5 text-zinc-200" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Certifications
                </span>
              </div>

              <div className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl bg-black/35 border border-white/[0.08] p-4 flex items-center gap-3.5"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                      <TechIcon iconKey={cert.iconKey} className="w-7 h-7" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-medium text-zinc-100 leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-0.5">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </LiquidGlassCard>
          </div>
        </div>
      </section>

      <footer id="contact" className="relative pt-16 pb-24 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <LiquidGlassCard className="reveal-card p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                  Contact
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
                  Let&apos;s connect
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
                  Reach out directly for Full Stack Developer or Software Developer roles,
                  product builds, or collaborations.
                </p>
                <div className="flex items-center gap-2 text-xs text-zinc-400 pt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <div className="rounded-xl bg-black/40 border border-white/[0.08] p-4 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 min-w-0 group"
                  >
                    <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span className="text-sm text-zinc-100 truncate group-hover:underline">
                      {PROFILE.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(PROFILE.email, "email")}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/10 text-xs text-zinc-300 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {copiedKey === "email" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded-xl bg-black/40 border border-white/[0.08] p-4 flex items-center justify-between gap-3">
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 min-w-0 group"
                  >
                    <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span className="text-sm text-zinc-100 group-hover:underline">
                      {PROFILE.phone}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(PROFILE.phone, "phone")}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/10 text-xs text-zinc-300 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {copiedKey === "phone" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-xl bg-zinc-100 text-zinc-950 p-3.5 flex items-center justify-between text-sm font-medium hover:bg-white transition-colors"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </LiquidGlassCard>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>
              © <span suppressHydrationWarning>{year}</span> {PROFILE.name}
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="liquid-glass-pill rounded-full px-3.5 py-1.5 text-zinc-300 hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
