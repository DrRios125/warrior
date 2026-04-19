import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { aboutHighlights } from "@/data/site";

export function CompanyOverviewSection() {
  return (
    <section className="section-padding pt-0">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <article>
            <p className="eyebrow">Professional Landscaping Company in Forney TX</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Dependable lawn care and cleanup for homeowners who want the job done right
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-muted">
              <p>
                Warrior Landscaping helps homeowners keep the property sharp with reliable lawn
                mowing, seasonal cleanup, mulch installation, and straightforward curb-appeal work.
              </p>
              <p>
                We stay focused on the Forney area so scheduling stays dependable, communication
                stays clear, and every property gets the same detail-minded finish.
              </p>
            </div>
            <ul className="mt-6 space-y-3">
              {aboutHighlights.map((highlight) => (
                <li className="flex items-start gap-3 text-sm leading-7 text-muted" key={highlight}>
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/contact" variant="secondary">
                Request a Free Quote
              </ButtonLink>
            </div>
          </article>
          <article className="surface-card relative min-h-[320px] overflow-hidden sm:min-h-[420px]">
            <Image
              src="/images/gallery/Dependable.jpg"
              alt="Freshly maintained backyard lawn in the Warrior Landscaping service area"
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/18" />
          </article>
        </div>
      </div>
    </section>
  );
}
