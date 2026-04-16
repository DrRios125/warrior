"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icons";
import { SiteLogo } from "@/components/layout/site-logo";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background">
      <div className="border-b border-white/10 bg-panel">
        <div className="container-shell flex flex-wrap items-center justify-between gap-3 py-3 text-sm text-muted">
          <span className="text-base font-semibold tracking-[0.02em] text-foreground">
            {siteConfig.phoneDisplay}
          </span>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">{siteConfig.location}</span>
            <ButtonLink href="/contact" size="sm">
              Request a Quote
            </ButtonLink>
          </div>
        </div>
      </div>
      <div className="container-shell">
        <div className="flex min-h-[96px] items-center justify-between gap-4 py-2">
          <SiteLogo compact />
          <nav className="hidden items-center gap-5 xl:flex">
            {mainNavigation.filter((item) => !item.cta).map((item) => {
              const isActive =
                pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <div className="group relative" key={item.href}>
                  <Link
                    className={cn(
                      "inline-flex items-center gap-2 text-sm text-muted hover:text-foreground",
                      isActive && "text-foreground",
                    )}
                    href={item.href}
                  >
                    {item.label}
                    {item.children?.length ? <span className="text-xs">+</span> : null}
                  </Link>
                  {item.children?.length ? (
                    <div className="invisible absolute left-0 top-full z-20 min-w-64 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="rounded-md border border-white/10 bg-panel p-3 shadow-[0_18px_40px_rgba(0,0,0,0.25)]">
                        <div className="grid gap-2">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              className="rounded-md px-3 py-2 text-sm text-muted hover:bg-white/5 hover:text-foreground"
                              href={child.href}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>
          <div className="flex items-center gap-3 xl:hidden">
            <ButtonLink href="/contact" size="sm">
              Quote
            </ButtonLink>
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-md border border-white/10 bg-panel text-foreground"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setIsOpen((current) => !current)}
            >
              <Icon name={isOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </div>
      {isOpen ? (
        <div id="mobile-navigation" className="border-t border-white/10 bg-background px-5 py-5 xl:hidden">
          <nav className="container-shell px-0">
            <div className="flex flex-col gap-3">
              {mainNavigation.map((item) => {
                const isActive =
                  pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

                return (
                  <div key={item.href} className="rounded-md border border-white/10 bg-panel">
                    <Link
                      className={cn(
                        "block px-4 py-3 text-sm text-muted",
                        isActive && "text-foreground",
                      )}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                    {item.children?.length ? (
                      <div className="border-t border-white/10 px-3 py-3">
                        <div className="grid gap-2">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              className="rounded-md px-3 py-2 text-sm text-muted hover:bg-white/5 hover:text-foreground"
                              href={child.href}
                              onClick={() => setIsOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
