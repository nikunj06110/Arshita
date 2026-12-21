import { SiteHeader } from "@/components/sections/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSnippet, AssessmentsPreview, ConnectStrip, ServicesPreview, StatsStrip, TeamPreview, UspSection } from "@/components/home/HomeSections";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF6EA] text-[#1C1C18]">
      <SiteHeader />
      <main>
        <HeroSection />
        <StatsStrip />
        <UspSection />
        <AboutSnippet />
        <TeamPreview />
        <ServicesPreview />
        <AssessmentsPreview />
        <TestimonialsSection />
        <ConnectStrip />
      </main>
      <FooterSection />
    </div>
  );
}
