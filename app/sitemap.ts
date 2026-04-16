import type { MetadataRoute } from "next";
import { mainNavigation } from "@/data/navigation";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Array.from(
    new Set([
      "/",
      ...mainNavigation
        .map((item) => item.href)
        .filter((href) => href.startsWith("/") && href !== "/"),
    ]),
  );

  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date(),
  }));
}
