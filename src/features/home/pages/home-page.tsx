import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HomeHero } from "@/features/home/components/home-hero";
import { HomeOverview } from "@/features/home/components/home-overview";
import { GovernmentSection } from "@/features/home/components/government-section";
import { TransparencySection } from "@/features/home/components/transparency-section";
import { ContactSection } from "@/features/home/components/contact-section";

export function HomePage() {
  return (
    <div id="top" className="min-h-svh bg-white text-brand-blue">
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <HomeHero />
        <HomeOverview />
        <GovernmentSection />
        <TransparencySection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
