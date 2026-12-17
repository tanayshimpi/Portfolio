import { Navbar } from "@/components/Navbar";
import { AchievementsSection } from "@/sections/AchievementsSection";
import { BeyondSection } from "@/sections/BeyondSection";
import { ContactSection } from "@/sections/ContactSection";
import { DnaSection } from "@/sections/DnaSection";
import { HeroSection } from "@/sections/HeroSection";
import { JourneySection } from "@/sections/JourneySection";
import { ProjectUniverseSection } from "@/sections/ProjectUniverseSection";
import { TechDnaSection } from "@/sections/TechDnaSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <DnaSection />
        <ProjectUniverseSection />
        <JourneySection />
        <AchievementsSection />
        <TechDnaSection />
        <BeyondSection />
      </main>
      <ContactSection />
    </>
  );
}
