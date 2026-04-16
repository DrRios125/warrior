import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { featuredServices } from "@/data/services";

export function FeaturedServicesSection() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Services"
          title="Landscaping, cleanup, and lawn care services"
          description="The site leads with the three services homeowners in the area are most likely to ask about first."
          align="center"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <ButtonLink href="/services" variant="secondary">
            View All Services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
