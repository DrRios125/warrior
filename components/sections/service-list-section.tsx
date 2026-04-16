import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icons";
import { offeredServiceList } from "@/data/site";

export function ServiceListSection() {
  return (
    <section className="section-padding pt-0">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <article className="surface-card relative min-h-[320px] overflow-hidden sm:min-h-[420px]">
            <Image
              src="/images/gallery/IMG_9407.jpeg"
              alt="Mulch bed refresh completed by Warrior Landscaping"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/18" />
          </article>
          <article>
            <p className="eyebrow">We Offer The Following Landscaping Services</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Core services built around curb appeal and routine property upkeep
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              Warrior Landscaping focuses on the services homeowners ask for most often, while
              keeping room to expand into additional service pages and quote workflows later.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {offeredServiceList.map((service) => (
                <li
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-panel px-4 py-4 text-sm text-muted"
                  key={service}
                >
                  <span className="mt-0.5 text-accent">
                    <Icon name="check" className="size-4" />
                  </span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/services">View All Services</ButtonLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
