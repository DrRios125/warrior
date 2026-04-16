import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { aboutHighlights, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how Warrior Landscaping approaches lawn care with disciplined service, dependable communication, and a clean professional standard.",
};

const standards = [
  "Show up when expected and communicate clearly if timing changes.",
  "Treat the property with respect and leave the finished work looking clean.",
  "Keep the service model straightforward so customers know what to expect.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A local landscaping company built on dependable standards"
        description="Warrior Landscaping serves homeowners who want reliable lawn care, clean property presentation, and a company that communicates clearly from the first call forward."
        imageSrc="/images/gallery/IMG_9353.jpeg"
        imageAlt="Freshly trimmed landscaping near a home"
        highlights={["Veteran-Owned", "Forney Local", "Dependable Service"]}
        primaryAction={{ label: "Call Now", href: siteConfig.phoneHref }}
        secondaryAction={{ label: "Request a Quote", href: "/contact" }}
      />
      <section className="section-padding pt-0">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
            <article className="surface-card p-7 sm:p-9">
              <p className="eyebrow">Our Approach</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
                Dependable work for homeowners who notice the details
              </h2>
              <div className="mt-6 space-y-5 text-base leading-8 text-muted">
                <p>
                  Warrior Landscaping was built for local homeowners who want lawn care and
                  landscaping handled by a company that takes communication and follow-through
                  seriously.
                </p>
                <p>
                  The veteran-owned identity matters because it reflects how the work is approached:
                  disciplined service, respect for the customer, and a strong standard for the
                  finished result.
                </p>
                <p>
                  We stay focused on the Forney area so the service stays dependable and every job
                  gets the same level of attention, whether it is routine mowing, seasonal cleanup,
                  or a bed refresh that sharpens the front of the property.
                </p>
              </div>
            </article>
            <div className="space-y-6">
              <article className="surface-card p-7 sm:p-8">
                <p className="eyebrow">What Clients Can Expect</p>
                <ul className="mt-6 space-y-4">
                  {standards.map((standard) => (
                    <li className="flex items-start gap-3 text-sm leading-7 text-muted" key={standard}>
                      <span className="mt-1 size-2 rounded-full bg-accent" />
                      <span>{standard}</span>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="surface-card p-7 sm:p-8">
                <p className="eyebrow">Built for Local Service</p>
                <ul className="mt-6 space-y-4">
                  {aboutHighlights.map((highlight) => (
                    <li className="flex items-start gap-3 text-sm leading-7 text-muted" key={highlight}>
                      <span className="mt-1 size-2 rounded-full bg-accent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="surface-card relative min-h-[280px] overflow-hidden">
                <Image
                  src="/images/gallery/IMG_9362.jpeg"
                  alt="Backyard lawn maintained by Warrior Landscaping"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/28" />
              </article>
            </div>
          </div>
        </div>
      </section>
      <CtaBand
        title="Ready for dependable lawn care or cleanup in the Forney area?"
        description="Call for the fastest response, or send a quote request through the contact form and we will follow up with the next step."
      />
    </>
  );
}
