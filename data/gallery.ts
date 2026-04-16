import type { GalleryProject } from "@/lib/types";

export const galleryProjects: GalleryProject[] = [
  {
    slug: "front-yard-reset",
    title: "Front Yard Reset",
    category: "Lawn Mowing",
    location: "Forney, TX",
    summary:
      "Presentation-focused mowing, edge cleanup, and detail work for a sharper front elevation.",
    beforeImage: "/images/gallery/front-yard-before.svg",
    afterImage: "/images/gallery/front-yard-after.svg",
  },
  {
    slug: "bed-refresh",
    title: "Bed Refresh",
    category: "Mulch and Flower Beds",
    location: "Heartland, TX",
    summary:
      "Fresh mulch, defined bed lines, and a cleaner visual frame around the front of the home.",
    beforeImage: "/images/gallery/bed-refresh-before.svg",
    afterImage: "/images/gallery/bed-refresh-after.svg",
  },
  {
    slug: "seasonal-cleanout",
    title: "Seasonal Cleanout",
    category: "Seasonal Cleanup",
    location: "Talty, TX",
    summary:
      "Overgrowth and debris removed to bring the property back to a clean, maintained condition.",
    beforeImage: "/images/gallery/cleanup-before.svg",
    afterImage: "/images/gallery/cleanup-after.svg",
  },
  {
    slug: "curb-appeal-touchup",
    title: "Curb Appeal Touch-Up",
    category: "Property Touch-Up",
    location: "Sunnyvale, TX",
    summary:
      "A fast visual cleanup designed to tighten the look of the lawn and front entry before visitors arrive.",
    beforeImage: "/images/gallery/curb-before.svg",
    afterImage: "/images/gallery/curb-after.svg",
  },
];
