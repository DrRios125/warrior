import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig, trustBadges } from "@/data/site";

export function HomeHero() {
  return (
    <section className="section-padding pb-12 pt-12">
      <div className="container-shell">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="grid min-h-[460px] justify-items-center gap-10 lg:min-h-[520px] xl:grid-cols-[1fr_minmax(600px,760px)_1fr] xl:items-center xl:gap-12">
            <div className="flex h-full w-full items-center justify-center">
              <Image
                src="/images/brand/logo-transparent.png"
                alt="Warrior Landscaping logo"
                width={497}
                height={524}
                unoptimized
                className="h-auto w-[180px] sm:w-[210px] lg:w-[230px] xl:w-[250px]"
              />
            </div>

            <div className="relative z-10 w-full max-w-[760px] text-center">
              <span className="eyebrow">FORNEY LANDSCAPING</span>
              <h1 className="balance-text mt-4 text-5xl font-semibold leading-[0.98] sm:text-6xl lg:text-[4.4rem]">
                {siteConfig.heroHeadline}
              </h1>
              <p className="mx-auto mt-5 max-w-[680px] text-base leading-8 text-muted sm:text-lg">
                {siteConfig.heroSupportingText}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-2">
                {trustBadges.map((badge) => (
                  <Badge key={badge}>{badge}</Badge>
                ))}
              </div>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href={siteConfig.phoneHref} size="lg">
                  Call Now
                </ButtonLink>
                <ButtonLink href="/contact" size="lg" variant="secondary">
                  Get a Free Quote
                </ButtonLink>
              </div>
            </div>

            <div className="flex h-full w-full items-center justify-center xl:justify-end">
              <Image
                src="/images/brand/Vet-transparent.png"
                alt="Veteran-owned business badge"
                width={142}
                height={172}
                unoptimized
                className="h-auto w-[140px] sm:w-[155px] lg:w-[165px] xl:w-[175px]"
              />
            </div>
          </div>
        </div>
        <div className="surface-card mt-10 overflow-hidden">
          <div className="relative min-h-[340px] sm:min-h-[460px]">
            <Image
              src="/images/gallery/IMG_9354.jpeg"
              alt="Warrior Landscaping lawn care work in Forney"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
