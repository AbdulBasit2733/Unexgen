import { NextRequest, NextResponse } from "next/server";
import { discovery, markdownResponse } from "./lib/agent-content";

export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept") ?? "";
  const quality = (mime: string) => {
    for (const entry of accept.toLowerCase().split(",")) {
      const [type, ...params] = entry.split(";").map((s) => s.trim());
      if (type !== mime) continue;
      const q = Number(params.find((p) => p.startsWith("q="))?.slice(2) ?? 1);
      return q >= 0 && q <= 1 ? q : 0;
    }
    return 0;
  };
  const md = quality("text/markdown");
  if (
    ["GET", "HEAD"].includes(request.method) &&
    !request.headers.has("rsc") &&
    md > 0 &&
    md >= quality("text/html")
  )
    return markdownResponse();
  const response = NextResponse.next();
  response.headers.set("Link", discovery);
  // Next replaces Vary for prerendered HTML. Keep shared caches from
  // serving that HTML to a later Markdown request for the same URL.
  response.headers.set("Cache-Control", "private, no-cache");
  response.headers.append("Vary", "Accept");
  return response;
}
export const config = { matcher: "/" };
