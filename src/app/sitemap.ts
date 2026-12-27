import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/experience", "/websites", "/live-production", "/resume", ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
