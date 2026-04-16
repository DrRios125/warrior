import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  compact?: boolean;
};

export function SiteLogo({ compact = false }: SiteLogoProps) {
  return (
    <Link
      className={cn("inline-flex items-center", compact ? "gap-3" : "gap-4")}
      href="/"
      aria-label="Warrior Landscaping home"
    >
      <span className="flex shrink-0 items-center justify-center">
        <Image
          src="/images/brand/logo-transparent.png"
          alt="Warrior Landscaping logo"
          width={497}
          height={524}
          unoptimized
          className={cn(
            "block w-auto object-contain",
            compact ? "h-[72px]" : "h-16",
          )}
          style={{
            height: compact ? "72px" : "64px",
            width: "auto",
          }}
        />
      </span>
      <span className="min-w-0">
        <span
          className={cn(
            "block font-display font-semibold leading-none text-foreground",
            compact ? "text-[1.85rem]" : "text-2xl sm:text-[2rem]",
          )}
        >
          Warrior Landscaping
        </span>
        {!compact ? (
          <span className="mt-1 block text-sm text-muted">
            Veteran-Owned / Forney, Texas
          </span>
        ) : null}
      </span>
    </Link>
  );
}
