import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import {
  commercialPropertyTypes,
  commercialServiceHighlights,
  commercialStandards,
} from "@/data/commercial-services";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Commercial Services",
  description:
    "Commercial landscaping and grounds care for managed properties in Forney and nearby communities.",
};

export default function CommercialServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Commercial Services"
        title="Commercial grounds care that keeps the property looking sharp"
        description="Warrior Landscaping provides dependable mowing, cleanup, bed presentation, and exterior touch-up service for commercial properties, managed sites, and common areas in and around Forney."
        imageSrc="/images/gallery/IMG_9354.jpeg"
        imageAlt="Clean commercial-style grounds care by Warrior Landscaping"
        highlights={["Recurring Service", "Managed Properties", "Forney Area Coverage"]}
        primaryAction={{ label: "Call Now", href: siteConfig.phoneHref }}
        secondaryAction={{ label: "Request a Quote", href: "/contact" }}
      />

      <section className="section-padding pt-0">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
            <article className="surface-card-strong p-7 sm:p-10">
              <p className="eyebrow">Commercial Focus</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
                Reliable site presentation without a complicated process
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                For property managers and business owners, curb appeal is part of the customer
                experience. Warrior Landscaping keeps the service model straightforward so sites stay
                presentable and communication stays clear.
              </p>
              <ul className="mt-8 space-y-4">
                {commercialStandards.map((item) => (
                  <li className="flex items-start gap-3 text-sm leading-7 text-muted" key={item}>
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/contact">Request Commercial Pricing</ButtonLink>
              </div>
            </article>

            <div className="grid gap-4 sm:grid-cols-2 sm:grid-rows-[240px_180px]">
              <article className="surface-card relative min-h-[260px] overflow-hidden sm:row-span-2 sm:min-h-0">
                <Image
                  src="/images/gallery/IMG_9408.jpeg"
                  alt="Fresh mulch and front presentation work"
                  fill
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
              </article>
              <article className="surface-card relative min-h-[190px] overflow-hidden">
                <Image
                  src="/images/gallery/IMG_9353.jpeg"
                  alt="Trimmed landscape beds and shrubs"
                  fill
                  sizes="(max-width: 1024px) 100vw, 20vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/18" />
              </article>
              <article className="surface-card relative min-h-[190px] overflow-hidden">
                <Image
                  src="/images/gallery/IMG_9362.jpeg"
                  alt="Clean backyard lawn and fence line"
                  fill
                  sizes="(max-width: 1024px) 100vw, 20vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/18" />
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-3">
            {commercialServiceHighlights.map((item, index) => (
              <article key={item.title} className="surface-card overflow-hidden">
                <div className="relative min-h-[220px] overflow-hidden border-b border-white/10">
                  <Image
                    src={
                      index === 0
                        ? "/images/gallery/IMG_9354.jpeg"
                        : index === 1
                          ? "/images/gallery/IMG_9407.jpeg"
                          : "/images/gallery/IMG_9008.JPG"
                    }
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/18" />
                </div>
                <div className="p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Service {index + 1}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold leading-tight">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-shell">
          <div className="surface-card p-7 sm:p-10">
            <p className="eyebrow">A Good Fit For</p>
            <div className="mt-4 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div>
                <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
                  Commercial properties that need a clean, dependable standard
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                  If the property needs routine exterior presentation without chasing down crews or
                  managing inconsistent communication, Warrior Landscaping is built to make that
                  easier.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {commercialPropertyTypes.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/10 bg-panel-strong px-4 py-4 text-sm font-medium text-foreground"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Commercial Quote"
        title="Need commercial service for a managed property or business site?"
        description="Call to discuss the property, or send the location and service needs through the quote form to get the next step."
      />
    </>
  );
}
