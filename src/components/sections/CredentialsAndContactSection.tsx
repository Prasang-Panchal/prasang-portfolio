"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Award, Check, Copy, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, PROFILE } from "@/data/portfolio";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { scrollToTop } from "@/lib/scroll";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import Magnetic from "@/components/ui/Magnetic";
import { TechIcon } from "@/components/icons/TechIcons";

export default function CredentialsAndContactSection() {
  const { copiedKey, copy } = useCopyToClipboard<"email" | "phone">();
  const [year, setYear] = useState<number>(() => new Date().getFullYear());

  useEffect(() => {
    const raf = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <section
        id="credentials"
        className="relative py-24 px-4 sm:px-8 border-t border-black/[0.08]"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Background"
            title="Education"
            italicWord="& Certifications"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="lg:col-span-6"
            >
              <LiquidGlassCard tiltIntensity={3.5} className="p-6 sm:p-8 h-full">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-black/[0.04] border border-black/[0.08] flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-zinc-800" />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                      Education
                    </span>
                  </div>
                  <span className="text-xs font-mono text-zinc-500">{EDUCATION.period}</span>
                </div>

                <div className="mt-5 space-y-1.5">
                  <h3 className="text-xl font-semibold text-zinc-950">{EDUCATION.degree}</h3>
                  <p className="text-sm text-zinc-700">{EDUCATION.institution}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/[0.08] flex items-center justify-between">
                  <span className="text-xs text-zinc-500">Result</span>
                  <span className="text-xs font-mono font-semibold text-zinc-900">
                    {EDUCATION.score}
                  </span>
                </div>
              </LiquidGlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="lg:col-span-6"
            >
              <LiquidGlassCard tiltIntensity={3.5} className="p-6 sm:p-8 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-black/[0.04] border border-black/[0.08] flex items-center justify-center">
                    <Award className="w-5 h-5 text-zinc-800" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                    Certifications
                  </span>
                </div>

                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <motion.div
                      key={cert.title}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-xl bg-white border border-black/[0.08] p-4 flex items-center gap-3.5"
                    >
                      <div className="w-12 h-12 rounded-xl bg-zinc-950 flex items-center justify-center shrink-0">
                        <TechIcon iconKey={cert.iconKey} className="w-7 h-7 text-white" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold text-zinc-950 leading-snug">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-zinc-500 mt-0.5">{cert.issuer}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </LiquidGlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="relative rounded-t-[32px] sm:rounded-t-[44px] bg-[#111214] text-[#f4f1ea] pt-20 pb-24 px-4 sm:px-10"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-white/10"
          >
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                Contact
              </span>
              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.05]">
                Let&apos;s build something{" "}
                <span className="font-editorial font-normal text-zinc-300">together</span>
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
              <div className="rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/25 transition-colors p-4 flex items-center justify-between gap-3">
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
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-zinc-200 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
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

              <div className="rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/25 transition-colors p-4 flex items-center justify-between gap-3">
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
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-zinc-200 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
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

              <Magnetic strength={0.18} className="block w-full">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full rounded-xl bg-[#f4f1ea] text-zinc-950 p-3.5 flex items-center justify-between text-sm font-medium hover:bg-white transition-colors"
                >
                  <span>LinkedIn Profile</span>
                  <span className="arrow-swap-wrap w-4 h-4">
                    <ArrowUpRight className="arrow-swap-primary w-4 h-4" />
                    <ArrowUpRight className="arrow-swap-secondary w-4 h-4" />
                  </span>
                </a>
              </Magnetic>
            </div>
          </motion.div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>
              © <span suppressHydrationWarning>{year}</span> {PROFILE.name}
            </p>
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={scrollToTop}
                className="rounded-full px-4 py-2 border border-white/15 text-zinc-300 hover:bg-white hover:text-zinc-950 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </Magnetic>
          </div>
        </div>
      </footer>
    </>
  );
}
