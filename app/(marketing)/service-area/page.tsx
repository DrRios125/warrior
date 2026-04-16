import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { nearbyCities, serviceAreaNotes } from "@/data/service-areas";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Service Area",
  description:
    "See the Warrior Landscaping service area for Forney and nearby communities within 15 miles.",
};

export default function ServiceAreaPage() {
  return (
    <>
      <PageHero
        eyebrow="Service Area"
        title="Proudly serving Forney and nearby communities within 15 miles"
        description="Warrior Landscaping keeps its coverage area focused so scheduling stays dependable and local homeowners can get responsive service without long delays."
        imageSrc="/images/gallery/IMG_9354.jpeg"
        imageAlt="Lawn care work in the Warrior Landscaping service area"
        highlights={["Forney, TX", "15-Mile Radius", "Local Scheduling"]}
        primaryAction={{ label: "Call Now", href: siteConfig.phoneHref }}
        secondaryAction={{ label: "Request a Quote", href: "/contact" }}
      />
      <section className="section-padding pt-0">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <article className="surface-card p-7 sm:p-9">
              <p className="eyebrow">Coverage</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
                Focused local routes keep service dependable
              </h2>
              <div className="mt-6 space-y-5 text-base leading-8 text-muted">
                {serviceAreaNotes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
              <div className="mt-8">
                <ButtonLink href="/contact" variant="secondary">
                  Check Availability
                </ButtonLink>
              </div>
            </article>
            <article className="surface-card relative min-h-[320px] overflow-hidden sm:min-h-[420px]">
              <Image
                src="/images/gallery/IMG_9008.JPG"
                alt="Residential lawn in the Warrior Landscaping coverage area"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/18" />
            </article>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {nearbyCities.map((group) => (
              <article key={group.title} className="surface-card p-6 sm:p-7">
                <h3 className="text-2xl font-semibold leading-tight">{group.title}</h3>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-muted">
                  {group.areas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="Not sure if your property falls inside the service area?"
        description="Call or send the address through the contact form and we can confirm coverage before moving forward."
      />
    </>
  );
}
