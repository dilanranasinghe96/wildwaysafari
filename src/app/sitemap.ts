import type { MetadataRoute } from "next";
import { parks } from "@/data/parks";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/safaris",
    ...parks.map((p) => `/safaris/${p.slug}`),
    "/about",
    "/contact",
    "/faq",
    "/privacy",
  ];
  return paths.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/privacy" ? "yearly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/safaris") ? 0.9 : 0.5,
  }));
}
