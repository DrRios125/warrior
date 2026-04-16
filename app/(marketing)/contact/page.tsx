import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/ui/page-hero";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Warrior Landscaping by phone or form for lawn care and landscaping service within the Forney area.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Warrior Landscaping for service in the Forney area"
        description="Call for the fastest response, or use the form to send property details, service needs, and the best way to reach you."
        imageSrc="/images/gallery/IMG_9407.jpeg"
        imageAlt="Mulch bed detail completed by Warrior Landscaping"
        highlights={["Call First", "Free Quotes", "15-Mile Service Radius"]}
        primaryAction={{ label: "Call Now", href: siteConfig.phoneHref }}
        secondaryAction={{ label: "View Services", href: "/services" }}
      />
      <section className="section-padding pt-0">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <article className="surface-card p-6 sm:p-7">
                <p className="eyebrow">Direct Contact</p>
                <div className="mt-5 space-y-4 text-sm text-muted">
                  <p>
                    <span className="block text-xs uppercase tracking-[0.18em] text-accent">
                      Phone
                    </span>
                    <span className="mt-1 block text-lg font-semibold text-foreground">
                      {siteConfig.phoneDisplay}
                    </span>
                  </p>
                  <p>
                    <span className="block text-xs uppercase tracking-[0.18em] text-accent">
                      Service Area
                    </span>
                    <span className="mt-1 block text-lg font-semibold text-foreground">
                      {siteConfig.serviceRadius}
                    </span>
                  </p>
                  <p>
                    <span className="block text-xs uppercase tracking-[0.18em] text-accent">
                      Best First Step
                    </span>
                    <span className="mt-1 block text-lg font-semibold text-foreground">
                      Call or send the quote form
                    </span>
                  </p>
                </div>
              </article>
              <article className="surface-card p-6 sm:p-7">
                <p className="eyebrow">Business Hours</p>
                <div className="mt-5 space-y-4">
                  {siteConfig.businessHours.map((item) => (
                    <div
                      key={item.days}
                      className="flex items-center justify-between gap-4 text-sm text-muted"
                    >
                      <span>{item.days}</span>
                      <span className="font-medium text-foreground">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </article>
              <article className="surface-card p-6 sm:p-7">
                <p className="eyebrow">Estimate Requests</p>
                <p className="mt-4 text-sm leading-7 text-muted">
                  Use the form to send your address, service needed, and any project notes. That
                  keeps quote requests organized and makes follow-up easier when scheduling opens.
                </p>
              </article>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
