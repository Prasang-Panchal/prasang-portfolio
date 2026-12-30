import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import FloatingGlassNav from "@/components/layout/FloatingGlassNav";
import FloatingWhatsAppButton from "@/components/layout/FloatingWhatsAppButton";
import Ambient3DField from "@/components/canvas/Ambient3DField";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import CursorTrail from "@/components/ui/CursorTrail";
import HeroSection from "@/components/sections/HeroSection";
import TechMarquee from "@/components/sections/TechMarquee";
import ProductionWorkSection from "@/components/sections/ProductionWorkSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import CredentialsAndContactSection from "@/components/sections/CredentialsAndContactSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressBar />
      <CursorTrail />

      <div className="relative min-h-screen">
        <Ambient3DField />

        <FloatingGlassNav />

        <main className="relative z-10">
          <HeroSection />
          <TechMarquee />
          <ProductionWorkSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <CredentialsAndContactSection />
        </main>

        <FloatingWhatsAppButton />
      </div>
    </SmoothScrollProvider>
  );
}
