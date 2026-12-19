import { siteUrl } from "@/lib/contact";
export const dynamic = "force-static";
export function GET() {
  return new Response(
    `User-agent: *
Content-Signal: search=yes, ai-train=no
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
