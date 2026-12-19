import { siteUrl } from "@/lib/contact";
import { solutions, solutionPath } from "@/lib/solar";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/contact",
    ...solutions.map(solutionPath),
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((path) => ({
    url: siteUrl + path,
    // Content revision dates, independent of crawl and rebuild times.
    lastModified:
      path === "" || path === "/contact" ? "2026-12-20" : "2026-12-19",
  }));
}
