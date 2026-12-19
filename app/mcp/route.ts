import { z } from "zod";
import { tools } from "@/lib/agent-tools";
import { siteUrl } from "@/lib/contact";
import {
  capabilities,
  definitions,
  protocolVersion,
  serverInfo,
} from "@/lib/mcp";

const versions = [protocolVersion, "2025-06-18", "2025-03-26"];
const requestSchema = z.object({
  jsonrpc: z.literal("2.0"),
  id: z.union([z.string(), z.number().int()]).optional(),
  method: z.string(),
  params: z.record(z.string(), z.unknown()).optional(),
});

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (
    origin &&
    origin !== siteUrl &&
    origin !== "https://www.unexgentechnology.in" &&
    !(
      process.env.NODE_ENV === "development" &&
      origin === new URL(request.url).origin
    )
  )
    return new Response(null, { status: 403 });
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return new Response(null, { status: 415 });
  const version = request.headers.get("mcp-protocol-version");
  if (version && !versions.includes(version))
    return new Response(null, { status: 400 });
  let id: string | number | null = null;
  const fail = (code: number, message: string, status = 200) =>
    Response.json({ jsonrpc: "2.0", id, error: { code, message } }, { status });
  const ok = (result: unknown) => Response.json({ jsonrpc: "2.0", id, result });
  const reader = request.body?.getReader();
  if (!reader) return fail(-32700, "Parse error", 400);
  const buffer = new Uint8Array(16384);
  let size = 0;
  let payload: unknown;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value.length + size > buffer.length) {
        await reader.cancel();
        return new Response(null, { status: 413 });
      }
      buffer.set(value, size);
      size += value.length;
    }
    payload = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(
        buffer.subarray(0, size),
      ),
    );
  } catch {
    return fail(-32700, "Parse error", 400);
  }
  const parsed = requestSchema.safeParse(payload);
  if (!parsed.success) return fail(-32600, "Invalid request", 400);
  const { method, params } = parsed.data;
  if (parsed.data.id === undefined) return new Response(null, { status: 202 });
  id = parsed.data.id;
  switch (method) {
    case "initialize": {
      const requested = params?.protocolVersion;
      return ok({
        protocolVersion:
          typeof requested === "string" && versions.includes(requested)
            ? requested
            : protocolVersion,
        capabilities,
        serverInfo,
      });
    }
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: definitions });
    case "tools/call": {
      const tool = tools.find((t) => t.name === params?.name);
      if (!tool) return fail(-32602, "Unknown tool");
      return ok(await tool.execute(params?.arguments));
    }
    default:
      return fail(-32601, "Method not found");
  }
}
