import { enquiry } from "@/lib/enquiry";
import { salesEmail } from "@/lib/contact";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
let limiter: Ratelimit | undefined;
const maxBytes = 16000;
export async function POST(req: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status });
  if (
    req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return fail(415);
  if (Number(req.headers.get("content-length")) > maxBytes) return fail(413);
  if (!req.body) return fail(400);
  let payload: unknown;
  try {
    // A streamed request may not include Content-Length.
    const reader = req.body.getReader();
    const bytes = new Uint8Array(maxBytes);
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (size + value.length > maxBytes) {
        await reader.cancel();
        return fail(413);
      }
      bytes.set(value, size);
      size += value.length;
    }
    payload = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)),
    );
  } catch {
    return fail(400);
  }
  const result = enquiry.safeParse(payload);
  if (!result.success) {
    const errors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && key !== "website")
        errors[key] ??= issue.message;
    }
    return Response.json({ ok: false, errors }, { status: 400 });
  }
  const {
    RESEND_API_KEY,
    ENQUIRY_FROM,
    ENQUIRY_TO,
    UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN,
  } = process.env;
  if (
    !RESEND_API_KEY ||
    !ENQUIRY_FROM ||
    !UPSTASH_REDIS_REST_URL ||
    !UPSTASH_REDIS_REST_TOKEN
  )
    return fail(503);
  try {
    limiter ??= new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "solar",
    });
    const ip =
      req.headers.get("x-vercel-forwarded-for") ??
      req.headers.get("x-forwarded-for")?.split(",")[0] ??
      "local";
    if (!(await limiter.limit(ip)).success) return fail(429);
    const data = result.data;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: "Bearer " + RESEND_API_KEY,
        "Content-Type": "application/json",
        "Idempotency-Key":
          "solar-" +
          Buffer.from(
            await crypto.subtle.digest(
              "SHA-256",
              new TextEncoder().encode(JSON.stringify(data)),
            ),
          ).toString("hex"),
      },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: [ENQUIRY_TO || salesEmail],
        subject: data.property + " solar enquiry",
        text: Object.entries(data)
          .filter(([, v]) => v)
          .map(([k, v]) => k + ": " + v)
          .join("\n"),
      }),
    });
    if (!response.ok || !(await response.json()).id) return fail(502);
    return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
}
