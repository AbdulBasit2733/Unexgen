import { siteUrl } from "@/lib/contact";
import { solutions, solutionPath } from "@/lib/solar";
export default function sitemap() {
  return [
    "",
    "/about",
    ...solutions.map(solutionPath),
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((path) => ({
    url: siteUrl + path,
  }));
}
