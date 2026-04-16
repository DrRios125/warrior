import type { Service } from "@/lib/types";

export const featuredServices: Service[] = [
  {
    slug: "lawn-mowing",
    title: "Lawn Mowing",
    summary: "Routine mowing that keeps the property sharp, even, and well-maintained.",
    description:
      "Consistent mowing, trimming, edging, and cleanup for homeowners who want dependable curb appeal without chasing down a crew.",
    icon: "mower",
    image: "/images/gallery/IMG_9354.jpeg",
    bullets: [
      "Scheduled mowing and trimming",
      "Clean edging and blow-off",
      "Reliable residential service routes",
    ],
    featured: true,
  },
  {
    slug: "seasonal-cleanup",
    title: "Seasonal Cleanup",
    summary: "Cleanup service for overgrowth, leaf buildup, and seasonal reset work.",
    description:
      "Spring and fall cleanup work designed to refresh the property, remove buildup, and get outdoor spaces back under control.",
    icon: "seasonal",
    image: "/images/gallery/IMG_9008.JPG",
    bullets: [
      "Leaf and debris removal",
      "Cutback and property refresh",
      "Pre-sale and season-change cleanup",
    ],
    featured: true,
  },
  {
    slug: "mulch-flower-beds",
    title: "Mulch and Flower Beds",
    summary: "Bed refresh work that adds definition, contrast, and a clean finished look.",
    description:
      "Mulch installation and flower bed touch-ups that improve curb appeal and give the front of the property a stronger, more intentional presentation.",
    icon: "mulch",
    image: "/images/gallery/IMG_9408.jpeg",
    bullets: [
      "Fresh mulch installation",
      "Bed cleanup and edge definition",
      "Designed for clean curb appeal",
    ],
    featured: true,
  },
];

export const additionalServices: Service[] = [
  {
    slug: "hedge-trimming",
    title: "Hedge Trimming",
    summary: "Shape overgrown shrubs and keep lines clean around the home.",
    description:
      "Straightforward shrub and hedge trimming for a neater, more maintained exterior.",
    icon: "trim",
    image: "/images/gallery/IMG_9353.jpeg",
    bullets: ["Entry shrubs", "Fence-line touch-ups", "Seasonal shaping"],
    featured: false,
  },
  {
    slug: "bed-edging",
    title: "Bed Edging",
    summary: "Restore crisp lines between turf, beds, and hard surfaces.",
    description:
      "Defined edges create a cleaner finish and help beds look intentional rather than overrun.",
    icon: "sprout",
    image: "/images/gallery/IMG_9407.jpeg",
    bullets: ["Manual edge cleanup", "Mulch-ready prep", "Sharper visual lines"],
    featured: false,
  },
  {
    slug: "yard-touch-ups",
    title: "Property Touch-Ups",
    summary: "Cleanup and presentation work before guests, listings, or events.",
    description:
      "Short-notice cleanup support for homeowners who need the property looking dialed in.",
    icon: "check",
    image: "/images/gallery/IMG_9362.jpeg",
    bullets: ["Quick cleanup visits", "Blow-off and detail work", "Presentation-focused"],
    featured: false,
  },
  {
    slug: "debris-removal",
    title: "Light Debris Removal",
    summary: "Remove loose organic yard waste and refresh outdoor spaces.",
    description:
      "A practical add-on service for storm aftermath, neglected corners, or seasonal buildup.",
    icon: "seasonal",
    image: "/images/gallery/IMG_9008.JPG",
    bullets: ["Leaf piles", "Loose branches", "General yard debris"],
    featured: false,
  },
];

export const allServices = [...featuredServices, ...additionalServices];
