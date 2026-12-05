import type { MetadataRoute } from "next";
import { services, servicePath } from "@/lib/catalogue";
import { siteUrl } from "@/lib/contact";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-05T00:00:00.000Z");
  return ["", ...services.map(servicePath)].map((path) => ({
    url: siteUrl + path,
    lastModified,
    changeFrequency: "weekly",
    priority: path ? 0.8 : 1,
  }));
}
