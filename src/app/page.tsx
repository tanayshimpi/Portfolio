import { Navbar } from "@/components/Navbar";
import { BuildSection } from "@/sections/BuildSection";
import { CapitalSection } from "@/sections/CapitalSection";
import { FlowSection } from "@/sections/FlowSection";
import { FooterSection } from "@/sections/FooterSection";
import { HeroSection } from "@/sections/HeroSection";
import { IntelligenceSection } from "@/sections/IntelligenceSection";
import { SignalSection } from "@/sections/SignalSection";
import { TrackRecordSection } from "@/sections/TrackRecordSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <SignalSection />
        <CapitalSection />
        <FlowSection />
        <IntelligenceSection />
        <BuildSection />
        <TrackRecordSection />
      </main>
      <FooterSection />
    </>
  );
}
