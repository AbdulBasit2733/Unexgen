import type { MetadataRoute } from "next";
import { services, servicePath } from "@/lib/catalogue";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...services.map(servicePath)].map((path) => ({
    url: "https://unexgentechnology.in" + path,
    changeFrequency: "weekly",
    priority: path ? 0.8 : 1,
  }));
}
