import { siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";

type CtaBandProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
};

export function CtaBand({
  eyebrow = "Work with Warrior Landscaping",
  title = "Call now or request a quote to get the next step for your property",
  description = "We keep communication direct and the service area focused so homeowners in and around Forney can get reliable help without a drawn-out process.",
}: CtaBandProps) {
  return (
    <section className="section-padding pt-0">
      <div className="container-shell">
        <div className="surface-card-strong p-7 sm:p-10 lg:p-12">
          <p className="eyebrow">{eyebrow}</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
                {title}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-muted">{description}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <span className="font-semibold text-foreground">{siteConfig.phoneDisplay}</span>
                <span>{siteConfig.serviceRadius}</span>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <ButtonLink href={siteConfig.phoneHref}>Call Now</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Request a Quote
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
