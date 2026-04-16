import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { ServiceListSection } from "@/components/sections/service-list-section";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { additionalServices, featuredServices } from "@/data/services";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Warrior Landscaping services including lawn mowing, seasonal cleanup, mulch and flower bed work, and other property care services for the Forney area.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Landscaping and lawn care services for homes in and around Forney"
        description="Warrior Landscaping focuses on dependable mowing, cleanup, mulch work, and detail-oriented property care for homeowners within 15 miles of Forney."
        imageSrc="/images/gallery/IMG_9408.jpeg"
        imageAlt="Mulch and flower bed service by Warrior Landscaping"
        highlights={["Lawn Mowing", "Seasonal Cleanup", "Mulch and Flower Beds"]}
        primaryAction={{ label: "Call Now", href: siteConfig.phoneHref }}
        secondaryAction={{ label: "Request a Quote", href: "/contact" }}
      />
      <section className="section-padding pt-0">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Featured"
            title="Top Services"
            description="These are the services most homeowners ask about first, so they lead the page."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>
      <ServiceListSection />
      <section className="section-padding pt-0">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Also Available"
            title="Additional Property Care Services"
            description="Additional services are shown separately so visitors understand Warrior Landscaping can help with more than routine mowing."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {additionalServices.map((service) => (
              <ServiceCard key={service.slug} service={service} compact />
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="Need pricing or want to confirm the right service for your property?"
        description="Call for the fastest response, or send your property details through the contact page and we will follow up with the right next step."
      />
    </>
  );
}
