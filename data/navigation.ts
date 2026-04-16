import { allServices, featuredServices } from "@/data/services";
import { siteConfig } from "@/data/site";
import type { FooterGroup, NavItem } from "@/lib/types";

const serviceChildren: NavItem[] = [
  ...featuredServices.map((service) => ({
    label: service.title,
    href: `/services#${service.slug}`,
  })),
  ...allServices
    .filter((service) => !service.featured)
    .map((service) => ({
      label: service.title,
      href: `/services#${service.slug}`,
    })),
];

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  {
    label: "Services",
    href: "/services",
    children: serviceChildren,
  },
  { label: "Commercial", href: "/commercial-services" },
  { label: "Service Area", href: "/service-area" },
  { label: "Blog", href: "/blog" },
  { label: "Request a Quote", href: "/contact", cta: true },
];

export const footerNavigation: FooterGroup[] = [
  {
    title: "Pages",
    items: mainNavigation.filter((item) => !item.cta),
  },
  {
    title: "Top Services",
    items: featuredServices.map((service) => ({
      label: service.title,
      href: `/services#${service.slug}`,
    })),
  },
  {
    title: "Get Started",
    items: [
      { label: "Call Now", href: siteConfig.phoneHref },
      { label: "Request a Quote", href: "/contact" },
      { label: "Commercial Services", href: "/commercial-services" },
    ],
  },
];
