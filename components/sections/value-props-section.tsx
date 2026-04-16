import { ButtonLink } from "@/components/ui/button-link";
import { valueProps } from "@/data/site";

export function ValuePropsSection() {
  return (
    <section className="section-padding pt-0">
      <div className="container-shell">
        <div className="surface-card p-7 sm:p-10">
          <p className="eyebrow">High Quality Landscaping Company in Forney TX</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
            Local service with clear communication and strong follow-through
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {valueProps.map((item) => (
              <article key={item.title}>
                <h3 className="text-2xl font-semibold leading-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <ButtonLink href="/contact" variant="secondary">
              Request a Free Quote
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
