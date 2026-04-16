import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icons";
import { whyChooseItems } from "@/data/site";

export function WhyChooseSection() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Why choose us?"
          title="Straightforward service with clear standards"
          description="Warrior Landscaping keeps the service model simple: show up, communicate clearly, and leave the property looking better than when we arrived."
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {whyChooseItems.map((item) => (
            <article className="surface-card h-full p-6" key={item.title}>
              <div className="flex size-12 items-center justify-center rounded-md border border-white/10 bg-panel-strong text-accent">
                <Icon name={item.icon} />
              </div>
              <h3 className="mt-5 text-2xl font-semibold leading-tight">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
