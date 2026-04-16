import type { IconName } from "@/lib/types";

export const siteConfig = {
  name: "Warrior Landscaping",
  tagline:
    "Veteran-owned lawn care and landscaping for homeowners in Forney and surrounding communities within 15 miles.",
  phoneDisplay: "214-281-2057",
  phoneHref: "tel:+12142812057",
  location: "Forney, TX 75126",
  serviceRadius: "15 miles around Forney, Texas",
  serviceAreaSummary: "Forney and nearby communities within a 15-mile radius",
  heroHeadline: "The Forney Landscaping Company You Can Trust",
  heroSupportingText:
    "Warrior Landscaping provides dependable lawn mowing, seasonal cleanup, mulch installation, and curb-appeal work for homes throughout Forney and nearby communities.",
  footerStatement:
    "Warrior Landscaping is built on dependable service, straightforward communication, and the kind of finished work homeowners feel good about when they pull into the driveway.",
  responseExpectation: "Fast response for calls and estimate requests",
  businessHours: [
    { days: "Monday - Friday", hours: "7:00 AM - 6:00 PM" },
    { days: "Saturday", hours: "8:00 AM - 2:00 PM" },
    { days: "Sunday", hours: "Closed" },
  ],
};

export const trustBadges = ["Veteran-Owned", "Local to Forney", "Free Estimates"];

export const whyChooseItems: Array<{
  title: string;
  description: string;
  icon: IconName;
}> = [
  {
    title: "Reliable Scheduling",
    description:
      "We keep our service area focused so routes stay dependable and communication stays clear.",
    icon: "clock",
  },
  {
    title: "Quality Work",
    description:
      "Clean mowing lines, tidy bed work, and detail-minded cleanup are part of every job.",
    icon: "check",
  },
  {
    title: "Built on Service",
    description:
      "Warrior Landscaping is veteran-owned and committed to treating every property with respect.",
    icon: "shield",
  },
];

export const aboutHighlights = [
  "Locally focused service within 15 miles of Forney.",
  "Veteran-owned standards with dependable follow-through.",
  "Clean lawn care, seasonal cleanup, and mulch work for stronger curb appeal.",
];

export const offeredServiceList = [
  "Lawn Mowing and Maintenance",
  "Seasonal Cleanup",
  "Mulch Installation and Bed Refresh",
  "Hedge Trimming and Property Touch-Ups",
  "Bed Edging and Yard Cleanup",
  "Residential Curb Appeal Improvements",
];

export const valueProps = [
  {
    title: "Local Expertise",
    description:
      "We know the neighborhoods, lot sizes, and seasonal conditions around Forney and tailor service accordingly.",
  },
  {
    title: "Professional Standards",
    description:
      "Dependable communication, respectful service, and a cleaner finished property are part of the job.",
  },
  {
    title: "Straightforward Quotes",
    description:
      "We keep the process simple so homeowners know what service is being recommended and what happens next.",
  },
  {
    title: "Customer First",
    description:
      "The goal is simple: make the property look better and make the experience easier for the customer.",
  },
];

export const estimateSteps = [
  "Call or send a quote request with the property details and service needed.",
  "We review the request and follow up to confirm scope and timing.",
  "You receive a clear next step for pricing, scheduling, or an on-site estimate.",
];
