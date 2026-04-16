import { CtaBand } from "@/components/sections/cta-band";
import { CompanyOverviewSection } from "@/components/sections/company-overview-section";
import { FeaturedServicesSection } from "@/components/sections/featured-services-section";
import { HomeHero } from "@/components/sections/home-hero";
import { ServiceListSection } from "@/components/sections/service-list-section";
import { ValuePropsSection } from "@/components/sections/value-props-section";
import { WhyChooseSection } from "@/components/sections/why-choose-section";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <FeaturedServicesSection />
      <CompanyOverviewSection />
      <WhyChooseSection />
      <ServiceListSection />
      <ValuePropsSection />
      <CtaBand />
    </>
  );
}
