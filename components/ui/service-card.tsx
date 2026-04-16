import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icons";
import type { Service } from "@/lib/types";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
  compact?: boolean;
};

export function ServiceCard({ service, compact = false }: ServiceCardProps) {
  return (
    <article
      id={service.slug}
      className={cn(
        "surface-card group flex h-full flex-col overflow-hidden",
        service.featured && !compact && "bg-panel-strong",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-white/8">
        <Image
          src={service.image}
          alt={`${service.title} service photo`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-black/18" />
        <div className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-md border border-white/12 bg-black/45 text-accent">
          <Icon name={service.icon} className="size-5" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold leading-tight">{service.title}</h3>
          <p className="text-sm leading-7 text-muted">{service.description}</p>
        </div>
        <ul className="mt-6 space-y-3 text-sm text-foreground/90">
          {service.bullets.map((bullet) => (
            <li className="flex items-start gap-3" key={bullet}>
              <span className="mt-0.5 text-accent">
                <Icon name="check" className="size-4" />
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ButtonLink href={`/services#${service.slug}`} variant={compact ? "subtle" : "secondary"} size="sm">
            Learn More
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
