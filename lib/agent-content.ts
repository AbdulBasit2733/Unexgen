import { companyProfile as co, siteUrl } from "./contact";
import { catalogue } from "./agent-tools";

const pages = catalogue
  .map((s) => `- [${s.name}](${s.url}): ${s.description}`)
  .join("\n");

export const markdown = `# ${co.legalName}

> Rooftop solar design and installation for homes, businesses and factories in ${co.address.city}, Maharashtra, India. Unexgen also advises on green cold storage, compressed biogas and carbon accounting.

## Solutions

${pages}

## Planning a project

- [Homepage and solar calculator](${siteUrl}/): Estimate rooftop solar savings from a monthly bill, tariff, usable roof area and desired offset. Estimates are indicative.
- [About Unexgen](${siteUrl}/about): Meet the team and learn how we plan and deliver projects.
- [Contact and quote requests](${siteUrl}/contact): Tell us about your project or call ${co.phoneDisplay}. Email ${co.email}.
- Office: ${co.address.fullLine}

## Optional

- [Privacy policy](${siteUrl}/privacy-policy)
- [Terms and conditions](${siteUrl}/terms-and-conditions)
- [Sitemap](${siteUrl}/sitemap.xml)
- [MCP server card](${siteUrl}/.well-known/mcp/server-card.json): Read-only service catalogue and solar estimates.
`;

export const discovery =
  '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain", </.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"';

export function markdownResponse() {
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: discovery,
    },
  });
}
