import type { MetadataRoute } from "next";
import { ALL_ROUTES } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://github.com/haanifaad/Spark-webpage";
  return ALL_ROUTES.map((route) => ({
    url: `${base}${route.href}`,
    lastModified: new Date(),
    changeFrequency: route.href === "/" ? "weekly" : "monthly",
    priority: route.href === "/" ? 1 : 0.7,
  }));
}
