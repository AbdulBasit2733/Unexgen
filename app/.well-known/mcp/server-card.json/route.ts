import { card } from "@/lib/mcp";
export const dynamic = "force-static";
export function GET() {
  return Response.json(card);
}
