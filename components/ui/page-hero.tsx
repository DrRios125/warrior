import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  highlights?: string[];
  primaryAction?: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
};

export function PageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  highlights = [],
  primaryAction,
  secondaryAction,
}: PageHeroProps) {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="balance-text mt-4 text-5xl font-semibold leading-tight sm:text-6xl">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-muted sm:text-lg">
            {description}
          </p>
          {highlights.length ? (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {highlights.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          ) : null}
          {(primaryAction || secondaryAction) && (
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {primaryAction ? (
                <ButtonLink href={primaryAction.href} size="lg">
                  {primaryAction.label}
                </ButtonLink>
              ) : null}
              {secondaryAction ? (
                <ButtonLink href={secondaryAction.href} size="lg" variant="secondary">
                  {secondaryAction.label}
                </ButtonLink>
              ) : null}
            </div>
          )}
        </div>
        <div className="surface-card mt-10 overflow-hidden">
          <div className="relative min-h-[320px] sm:min-h-[420px]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/18" />
          </div>
        </div>
      </div>
    </section>
  );
}
