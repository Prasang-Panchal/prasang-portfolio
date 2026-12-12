import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import FloatingGlassNav from "@/components/layout/FloatingGlassNav";
import FloatingWhatsAppButton from "@/components/layout/FloatingWhatsAppButton";
import HeroSection from "@/components/sections/HeroSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProductionWorkSection from "@/components/sections/ProductionWorkSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import CredentialsAndContactSection from "@/components/sections/CredentialsAndContactSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen">
        {/* Subtle studio background depth: soft masked dot grain & slow warm/cool ambient light */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
          <div className="studio-ambient-dots absolute inset-0" />
          <div
            className="ambient-orb-warm absolute -top-36 right-[8%] w-[520px] h-[520px] rounded-full blur-[130px]"
            style={{ background: "radial-gradient(circle, rgba(217,159,98,0.14), transparent 70%)" }}
          />
          <div
            className="ambient-orb-cool absolute top-[42%] -left-28 w-[460px] h-[460px] rounded-full blur-[130px]"
            style={{ background: "radial-gradient(circle, rgba(148,163,184,0.1), transparent 70%)" }}
          />
        </div>

        <FloatingGlassNav />

        <main className="relative z-10">
          <HeroSection />
          <SkillsSection />
          <ExperienceSection />
          <ProductionWorkSection />
          <ProjectsSection />
          <CredentialsAndContactSection />
        </main>

        <FloatingWhatsAppButton />
      </div>
    </SmoothScrollProvider>
  );
}
