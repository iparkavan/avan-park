import { CapabilitiesSection } from "@/components/home/capabilities-section";
import { ContactCTASection } from "@/components/home/contact-cta-section";
import { HeroSection } from "@/components/home/hero-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { TechnologySection } from "@/components/home/technology-section";
import { SiteFooter } from "@/components/site/site-footer";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />

        <CapabilitiesSection />

        <ProjectsSection />

        <TechnologySection />

        <ContactCTASection />

        <SiteFooter />
      </main>
    </>
  );
}
