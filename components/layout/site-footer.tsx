import Link from "next/link";
import { footerNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { SiteLogo } from "@/components/layout/site-logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-panel">
      <div className="container-shell py-14">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr_0.8fr]">
          <div className="space-y-5">
            <SiteLogo />
            <p className="max-w-md text-sm leading-7 text-muted">{siteConfig.footerStatement}</p>
            <div className="space-y-2 text-sm text-muted">
              <p className="font-semibold text-foreground">{siteConfig.phoneDisplay}</p>
              <p>{siteConfig.location}</p>
              <p>{siteConfig.serviceAreaSummary}</p>
            </div>
          </div>
          {footerNavigation.map((group) => (
            <div key={group.title}>
              <h2 className="text-base font-semibold text-foreground">{group.title}</h2>
              <div className="mt-4 grid gap-2">
                {group.items.map((item) => (
                  <Link
                    key={`${group.title}-${item.href}`}
                    className="text-sm text-muted hover:text-foreground"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-white/10 pt-5 text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
