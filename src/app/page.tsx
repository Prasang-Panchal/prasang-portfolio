import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import FloatingGlassNav from "@/components/layout/FloatingGlassNav";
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
        <FloatingGlassNav />

        <main className="relative z-10">
          <HeroSection />
          <SkillsSection />
          <ExperienceSection />
          <ProductionWorkSection />
          <ProjectsSection />
          <CredentialsAndContactSection />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
