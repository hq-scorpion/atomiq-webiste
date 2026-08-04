import Navbar from "@/components/layout/navbar";
import HeroSection from "@/components/sections/hero-section";
import NotebookSection from "@/components/sections/notebook-section";
import EnginesSection from "@/components/sections/engines-section";
import FeaturesSection from "@/components/sections/features-section";
import SafetySection from "@/components/sections/safety-section";
import UnderTheHoodSection from "@/components/sections/under-the-hood-section";
import RoadmapSection from "@/components/sections/roadmap-section";
import FaqSection from "@/components/sections/faq-section";
import CtaSection from "@/components/sections/cta-section";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col w-full">
      <Navbar />
      <main className="flex-1 w-full flex flex-col">
        <HeroSection />
        <NotebookSection />
        <EnginesSection />
        <FeaturesSection />
        <SafetySection />
        <UnderTheHoodSection />
        <RoadmapSection />
        <FaqSection />
        <CtaSection />
      </main>
    </div>
  );
}
